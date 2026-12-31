<script lang="ts">
import type { Tache, CategorieTache, ImportanceTache, FrequenceTache, UniteIntervalle, JourSemaine } from 'dr-house-shared/domaine/entites/index.js';
import { FrequenceTache as FT, UniteIntervalle as UI, JourSemaine as JS, CategorieTache as CT, ImportanceTache as IT } from 'dr-house-shared/domaine/entites/index.js';

let {
  open = false,
  onClose,
  onSubmit,
  taskId,
  isEdit = false,
  fact = false
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: Tache) => void;
  taskId?: string;
  isEdit?: boolean;
  fact?: boolean;
} = $props();

let factState = $state<boolean>(false);

const categories = $derived([
  { label: 'Sport', value: CT.SPORT },
  { label: 'Nutrition', value: CT.NUTRITION },
  { label: 'Traitement', value: CT.TRAITEMENT },
  { label: 'Soins', value: CT.SOINS },
  { label: 'Autre', value: CT.AUTRE }
]);

const importances = $derived([
  { label: 'Obligatoire', value: IT.OBLIGATOIRE },
  { label: 'Recommandé', value: IT.RECOMMANDE },
  { label: 'Optionnel', value: IT.OPTIONNEL }
]);

const frequencies = $derived([
  { label: 'Unique', value: FT.UNIQUE },
  { label: 'Quotidien', value: FT.QUOTIDIEN },
  { label: 'Hebdomadaire', value: FT.HEBDOMADAIRE },
  { label: 'Intervalle', value: FT.INTERVALLE }
]);

const units = $derived([
  { label: 'Jour', value: UI.JOUR },
  { label: 'Semaine', value: UI.SEMaine },
  { label: 'Mois', value: UI.MOIS }
]);

const daysOfWeek = $derived([
  { label: 'Lundi', value: JS.LUNDI },
  { label: 'Mardi', value: JS.MARDI },
  { label: 'Mercredi', value: JS.MERCREDI },
  { label: 'Jeudi', value: JS.JEUDI },
  { label: 'Vendredi', value: JS.VENDREDI },
  { label: 'Samedi', value: JS.SAMADI },
  { label: 'Dimanche', value: JS.DIMANCHE }
]);

// Form state
let titre = $state('');
let sousTitre = $state('');
let categorie = $state(CT.SPORT);
let importance = $state(IT.OBLIGATOIRE);
let dateDebut = $state<Date>(new Date());
let echeance = $state<Date | null>(null);
let heureCible = $state('');
let repetition = $state({ frequence: FT.UNIQUE });
let joursSelectionnes = $state<JourSemaine[]>([]);
let fait = $state(false);
let faitLe = $state<Date | null>(null);
let icone = $state<string | null>(null);

function handleSubmit() {
  const newTask: Tache = {
    id: taskId || crypto.randomUUID(),
    patientId: isEdit ? '' : '',
    sourceId: null,
    titre: titre,
    sousTitre: sousTitre || null,
    categorie: categorie,
    importance: importance,
    fait: fait,
    faitLe: fait ? new Date() : null,
    dateDebut: dateDebut,
    echeance: echeance || null,
    heureCible: heureCible || null,
    repetition: {
      frequence: repetition.frequence
    },
    icone: icone || null
  };

  if (onSubmit) {
    onSubmit(newTask);
  }
  openClose();
}

function openClose() {
  open ? onClose() : null;
  // On ferme après soumission
}

function handleDayChange(day: JourSemaine) {
  if (joursSelectionnes.includes(day)) {
    joursSelectionnes = joursSelectionnes.filter(d => d !== day);
  } else {
    joursSelectionnes = [...joursSelectionnes, day];
  }
}
</script>

<div class="p-6">
  <h2 class="text-xl font-bold text-base-content mb-6">{isEdit ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>
  
  <form class="space-y-6" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="title">Titre*</label>
        <input 
          type="text" 
          bind:value={titre} 
          id="title" 
          class="input input-bordered w-full"
          placeholder="Ex: Prendre le médicament"
          required
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="subtitle">Sous-titre</label>
        <input 
          type="text" 
          bind:value={sousTitre} 
          id="subtitle" 
          class="input input-bordered w-full"
          placeholder="Ex: 8h00 le matin"
        />
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="category">Catégorie*</label>
        <select bind:value={categorie} id="category" class="select select-bordered w-full">
          {#each categories as cat}
            <option value={cat.value}>{cat.label}</option>
          {/each}
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="importance">Importance*</label>
        <select bind:value={importance} id="importance" class="select select-bordered w-full">
          {#each importances as imp}
            <option value={imp.value}>{imp.label}</option>
          {/each}
        </select>
      </div>
    </div>
    
    <div>
      <label class="block text-sm font-medium text-base-content/60 mb-2" for="dateDebut">Date de début*</label>
      <input 
        type="date" 
        bind:value={dateDebut} 
        id="dateDebut" 
        class="input input-bordered w-full"
        required
      />
    </div>
    
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="echeance">Échéance</label>
        <input 
          type="date" 
          bind:value={echeance} 
          id="echeance" 
          class="input input-bordered w-full"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="heureCible">Heure cible</label>
        <input 
          type="time" 
          bind:value={heureCible} 
          id="heureCible" 
          class="input input-bordered w-full"
          placeholder="Ex: 08:00"
        />
      </div>
    </div>
    
    <div>
      <label class="block text-sm font-medium text-base-content/60 mb-2" for="repetition">Répétition</label>
      <select bind:value={repetition.frequence} id="repetition" class="select select-bordered w-full">
        {#each frequencies as freq}
          <option value={freq.value}>{freq.label}</option>
        {/each}
      </select>
      
      {#if repetition.frequence === FT.HEBDOMADAIRE || repetition.frequence === FT.INTERVALLE}
        <div class="mt-4">
          <label class="block text-sm font-medium text-base-content/60 mb-2" for="jours">Jours (pour hebdo/intervalle)</label>
          <div class="grid grid-cols-7 gap-2" id="jours">
            {#each daysOfWeek as day}
              <button
                class="flex items-center justify-center rounded-full border px-3 py-1 cursor-pointer {joursSelectionnes.includes(day.value) ? 'bg-primary text-primary-content' : 'text-base-content/50 hover:bg-primary/10'}"
                onclick={() => handleDayChange(day.value)}
                onkeydown={(e) => { if (e.key === ' ' || e.key === 'Enter') { handleDayChange(day.value); } }}
              >
                <span>{day.label}</span>
              </button>
            {/each}
          </div>
        </div>
      {/if}
    </div>
    
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-base-content/60 mb-2" for="terminee">Terminée</label>
        <select 
          class="select select-bordered w-full"
          onchange={(e) => { factState = e.target.value === 'true' }}
        >
          <option value="true">Oui</option>
          <option value="false">Non</option>
        </select>
      </div>
      {#if factState}
        <div>
          <label class="block text-sm font-medium text-base-content/60 mb-2" for="faitLe">Date de réalisation</label>
          <input type="date" bind:value={faitLe} id="faitLe" class="input input-bordered w-full" />
        </div>
      {/if}
    </div>
    
    <div>
      <label class="block text-sm font-medium text-base-content/60 mb-2" for="icone">Icône</label>
      <input 
        type="text" 
        bind:value={icone} 
        id="icone" 
        class="input input-bordered w-full"
        placeholder="Ex: dumbbell, apple, pill"
      />
      <small class="text-xs text-base-content/50">Laisser vide pour utiliser l'icône par défaut</small>
    </div>
    
    <div class="mt-8">
      <button 
        type="submit" 
        class="btn btn-primary w-full"
      >
        {isEdit ? 'Mettre à jour' : 'Créer la tâche'}
      </button>
      <button 
        type="button" 
        class="btn btn-outline w-full mt-2"
        onclick={onClose}
      >
        Annuler
      </button>
    </div>
  </form>
</div>

<style>
:global(.input) {
  border-radius: .5rem;
  border: 1px solid var(--color-border, #d1d5db);
  transition-property: color, background-color, border-color, text-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
:global(.input):focus {
  outline: 2px solid var(--color-primary, #22c55e);
  outline-offset: 2px;
}

:global(.select) {
  border-radius: .5rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3E%3Cpath d='M6 9l6 6-6 6'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  border: 1px solid var(--color-border, #d1d5db);
  padding: 0.5rem 3rem 0.5rem 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--color-primary, #22c55e);
  cursor: pointer;
}
:global(.select):focus {
  outline: 2px solid var(--color-primary, #22c55e);
  outline-offset: 2px;
}
:global(.select) option {
  background: white;
}

:global(.input)::-webkit-outer-spin-button,
:global(.input)::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>