export type ThemePreference = 'system' | 'light' | 'dark';
export type TextSizePreference = 'normal' | 'large';

export type NotificationKey = 'medicaments' | 'rendezVous' | 'messages' | 'sons';

export type NotificationPreferences = Record<NotificationKey, boolean>;

export const NOTIFICATION_KEYS: NotificationKey[] = [
	'medicaments',
	'rendezVous',
	'messages',
	'sons'
];

const STORAGE_KEYS = {
	theme: 'dr-house-theme',
	textSize: 'dr-house-text-size',
	reduceMotion: 'dr-house-reduce-motion',
	notifications: 'dr-house-notifications'
} as const;

function createDefaultNotifications(): NotificationPreferences {
	return {
		medicaments: true,
		rendezVous: true,
		messages: true,
		sons: true
	};
}

function read(key: string): string | null {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

function write(key: string, value: string): void {
	try {
		localStorage.setItem(key, value);
	} catch {
		// Stockage indisponible (mode privé, quota, etc.).
	}
}

function isTheme(value: string | null): value is ThemePreference {
	return value === 'system' || value === 'light' || value === 'dark';
}

function isTextSize(value: string | null): value is TextSizePreference {
	return value === 'normal' || value === 'large';
}

class AppSettingsStore {
	theme = $state<ThemePreference>('system');
	textSize = $state<TextSizePreference>('normal');
	reduceMotion = $state(false);
	notifications = $state<NotificationPreferences>(createDefaultNotifications());
	resolvedTheme = $state<'light' | 'dark'>('light');

	private media: MediaQueryList | null = null;
	private initialized = false;

	constructor() {
		this.hydrate();
		this.apply();
	}

	private hydrate(): void {
		if (typeof window === 'undefined') return;

		const theme = read(STORAGE_KEYS.theme);
		if (isTheme(theme)) this.theme = theme;

		const textSize = read(STORAGE_KEYS.textSize);
		if (isTextSize(textSize)) this.textSize = textSize;

		const reduceMotion = read(STORAGE_KEYS.reduceMotion);
		this.reduceMotion =
			reduceMotion === null
				? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
				: reduceMotion === 'true';

		const rawNotifications = read(STORAGE_KEYS.notifications);
		if (rawNotifications) {
			try {
				const parsed = JSON.parse(rawNotifications) as Partial<NotificationPreferences>;
				for (const key of NOTIFICATION_KEYS) {
					if (typeof parsed[key] === 'boolean') this.notifications[key] = parsed[key];
				}
			} catch {
				// Préférences illisibles : on conserve les valeurs par défaut.
			}
		}
	}

	init(): void {
		if (this.initialized || typeof window === 'undefined') return;
		this.initialized = true;
		this.media = window.matchMedia('(prefers-color-scheme: dark)');
		this.media.addEventListener('change', this.handleSystemThemeChange);
		this.apply();
	}

	setTheme(theme: ThemePreference): void {
		this.theme = theme;
		write(STORAGE_KEYS.theme, theme);
		this.apply();
	}

	setTextSize(textSize: TextSizePreference): void {
		this.textSize = textSize;
		write(STORAGE_KEYS.textSize, textSize);
		this.apply();
	}

	setReduceMotion(reduceMotion: boolean): void {
		this.reduceMotion = reduceMotion;
		write(STORAGE_KEYS.reduceMotion, String(reduceMotion));
		this.apply();
	}

	setNotification(key: NotificationKey, value: boolean): void {
		this.notifications[key] = value;
		write(STORAGE_KEYS.notifications, JSON.stringify(this.notifications));
	}

	reset(): void {
		this.theme = 'system';
		this.textSize = 'normal';
		this.reduceMotion = false;
		this.notifications = createDefaultNotifications();
		write(STORAGE_KEYS.theme, this.theme);
		write(STORAGE_KEYS.textSize, this.textSize);
		write(STORAGE_KEYS.reduceMotion, String(this.reduceMotion));
		write(STORAGE_KEYS.notifications, JSON.stringify(this.notifications));
		this.apply();
	}

	private handleSystemThemeChange = (): void => {
		if (this.theme === 'system') this.apply();
	};

	private apply(): void {
		if (typeof document === 'undefined') return;

		const systemDark =
			typeof window !== 'undefined' &&
			(window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
		const resolved: 'light' | 'dark' =
			this.theme === 'system' ? (systemDark ? 'dark' : 'light') : this.theme;

		this.resolvedTheme = resolved;

		const root = document.documentElement;
		root.dataset.theme = resolved;
		root.dataset.reduceMotion = String(this.reduceMotion);
		root.dataset.textSize = this.textSize;

		const meta = document.querySelector('meta[name="theme-color"]');
		meta?.setAttribute('content', resolved === 'dark' ? '#1c1c1e' : '#ffffff');
	}
}

export const settingsStore = new AppSettingsStore();
