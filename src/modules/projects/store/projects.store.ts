import { useLocalStorage } from '@vueuse/core';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { Project } from '../interfaces/project.interface';

const initialload = (): Project[] => {
  return [
    {
      id: crypto.randomUUID(),
      name: 'Project 1',
      tasks: [
        {
          id: crypto.randomUUID(),
          name: 'Task 1',
          completedAt: new Date(),
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      name: 'Project 2',
      tasks: [
        {
          id: crypto.randomUUID(),
          name: 'Task 2',
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      name: 'Project 3',
      tasks: [
        {
          id: crypto.randomUUID(),
          name: 'Task 3',
        },
      ],
    },
  ];
};

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref(useLocalStorage<Project[]>('projects', initialload()));
  const addProject = (name: string): void => {
    if (!name.trim()) return;
    projects.value.push({
      id: crypto.randomUUID(),
      name,
      tasks: [],
    });
  };

  const addTaskToProject = (projectId: string, taskName: string): void => {
    if (!taskName.trim()) return;
    const project = projects.value.find((p) => p.id === projectId);
    if (!project) return;
    project.tasks.push({
      id: crypto.randomUUID(),
      name: taskName,
    });
  };

  const toggleTask = (projectId: string, taskId: string): void => {
    const project = projects.value.find((p) => p.id === projectId);
    if (!project) return;
    const task = project.tasks.find((t) => t.id === taskId);
    if (!task) return;
    task.completedAt = task.completedAt ? undefined : new Date();
  };

  return {
    //Properties
    projects,
    // Getters o properties computadas
    projectList: computed(() => [...projects.value]),
    notProjects: computed(() => projects.value.length === 0),
    projectWithCompletion: computed(() => {
      return projects.value.map((project) => {
        const total = project.tasks.length;
        const completed = project.tasks.filter((t) => t.completedAt).length;
        const completion = total === 0 ? 0 : Math.round((completed / total) * 100);
        return {
          id: project.id,
          name: project.name,
          taskCount: total,
          completion,
        };
      });
    }),
    // Actions o métodos
    addProject,
    addTaskToProject,
    toggleTask,
  };
});
