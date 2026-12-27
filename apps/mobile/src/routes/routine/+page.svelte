<script lang="ts">
	import RoutineBanner from '#lib/components/RoutineBanner.svelte';
	import TasksSection from '#lib/components/TasksSection.svelte';
	import TaskDetails from '#lib/components/sheets/TaskDetails.svelte';
	import Page from '#lib/components/Page.svelte';
	import SheetX from '#lib/components/SheetX.svelte';
	import SheetY from '#lib/components/SheetY.svelte';
	import { routineTasks, type Task } from '#lib/utils/tasks.ts';
import Apple from 'lucide-svelte/icons/apple';
import Dumbbell from 'lucide-svelte/icons/dumbbell';
import NotebookPen from 'lucide-svelte/icons/notebook-pen';
import QuickAction from '#lib/components/QuickAction.svelte';
    import Hello from '#lib/components/sheets/Hello.svelte';
    import AddTask from '#lib/components/sheets/AddTask.svelte';
    import AddTaskForm from '#lib/components/sheets/AddTaskForm.svelte';

	let slide = $state(0);
	let tasks = $state<Task[]>(routineTasks.map((task) => ({ ...task })));
	let sheetFlagx = $state(false);
	let activeKeyx = $state<'sport' | 'nutrition' | 'routine' | null>(null);

	function openSheetX(key: 'sport' | 'nutrition' | 'routine') {
		activeKeyx = key;
		sheetFlagx = true;
	}
	function closeSheetX() {
		sheetFlagx = false;
		activeKeyx = null;
	}

	let taskSheetOpen = $state(false);
	let selectedTask = $state<Task | null | "addTask">(null);

	function openTaskSheet(task: Task | "addTask") {
		switch (task) {
		  case "addTask":
			selectedTask = "addTask";
			break;
		  default:
			selectedTask = task as Task;
		}
		taskSheetOpen = true;
	}

	function closeTaskSheet() {
		taskSheetOpen = false;
		selectedTask = null;
	}

	function toggleTask(task: Task) {
		const updated = tasks.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t));
		tasks = updated;
		selectedTask = updated.find((t) => t.id === task.id) ?? task;
	}



	type ActionKey = 'sport' | 'nutrition' | 'routine';

	const actions = [
		{ key: 'sport', label: 'Sport', Icon: Dumbbell, component: Hello },
		{ key: 'nutrition', label: 'Nourriture', Icon: Apple, component: Hello },
		{ key: 'routine', label: 'Routine', Icon: NotebookPen, component: Hello }
	];
</script>

<Page title="Patient" maxWidth="md" padding="md" bottomNav={true} fullHeight={true} class="pt-3">
	<RoutineBanner bind:index={slide} />

	<div class="flex items-start justify-between px-2 py-6">
		{#each actions as { key, label, Icon } (key)}
			<QuickAction {label} {Icon} onclick={() => openSheetX(key as ActionKey)} />
		{/each}
	</div>

	<div class="h-px w-full bg-base-content/10"></div>

	<TasksSection {tasks} onSelectTask={openTaskSheet} />
</Page>

<SheetX open={sheetFlagx} onClose={closeSheetX} >
    {#each actions as action }
        {#if activeKeyx !== null && activeKeyx === action.key}
            <action.component />
        {/if}
    {/each}
</SheetX>

<SheetY open={taskSheetOpen} onClose={closeTaskSheet}>
    {#if selectedTask !== null && selectedTask !== "addTask"}
        <TaskDetails task={selectedTask} onToggleDone={toggleTask} />
    {:else if selectedTask === "addTask"}
        <AddTaskForm 
          onClose={closeTaskSheet} 
          onSubmit={(task) => {
            // Add new task to the list or handle appropriately
            const existingTask = routineTasks.find(t => t.id === task.id);
            if (existingTask) {
              // Update existing
              const index = routineTasks.findIndex(t => t.id === task.id);
              routineTasks[index] = { ...routineTasks[index], ...task };
            } else {
              // Add new
              routineTasks.push(task);
            }
            closeTaskSheet();
          }}
        />
    {/if}
</SheetY>
