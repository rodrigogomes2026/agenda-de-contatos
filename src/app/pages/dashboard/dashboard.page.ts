import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { Chart, ChartConfiguration } from 'chart.js/auto';

import { TASK_STATUS_OPTIONS } from '../../models/task.model';
import { ContactService } from '../../services/contact.service';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
})
export class DashboardPage implements AfterViewInit, OnDestroy {
  @ViewChild('statusChartCanvas') statusChartCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('tasksPerContactChartCanvas') tasksPerContactChartCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('contactsChartCanvas') contactsChartCanvas?: ElementRef<HTMLCanvasElement>;

  private readonly contactService = inject(ContactService);
  private readonly taskService = inject(TaskService);

  readonly contacts = this.contactService.contacts;
  readonly tasks = this.taskService.tasks;

  private viewReady = false;
  private statusChart?: Chart;
  private tasksPerContactChart?: Chart;
  private contactsChart?: Chart;

  constructor() {
    effect(() => {
      this.contacts();
      this.tasks();

      if (this.viewReady) {
        this.renderCharts();
      }
    });
  }

  get totalContacts(): number {
    return this.contacts().length;
  }

  get totalTasks(): number {
    return this.tasks().length;
  }

  get completedTasks(): number {
    return this.tasks().filter((task) => task.status === 'done').length;
  }

  get inProgressTasks(): number {
    return this.tasks().filter((task) => task.status === 'doing').length;
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.renderCharts();
  }

  ngOnDestroy(): void {
    this.destroyCharts();
  }

  private renderCharts(): void {
    this.renderStatusChart();
    this.renderTasksPerContactChart();
    this.renderContactsChart();
  }

  private renderStatusChart(): void {
    const canvas = this.statusChartCanvas?.nativeElement;
    if (!canvas) {
      return;
    }

    const counts = TASK_STATUS_OPTIONS.map(
      (option) => this.tasks().filter((task) => task.status === option.value).length
    );

    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: TASK_STATUS_OPTIONS.map((option) => option.label),
        datasets: [
          {
            data: counts,
            backgroundColor: ['#64748b', '#f59e0b', '#22c55e'],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    };

    this.statusChart?.destroy();
    this.statusChart = new Chart(canvas, config);
  }

  private renderTasksPerContactChart(): void {
    const canvas = this.tasksPerContactChartCanvas?.nativeElement;
    if (!canvas) {
      return;
    }

    const contactLabels: string[] = [];
    const taskCounts: number[] = [];

    for (const contact of this.contacts()) {
      contactLabels.push(contact.name);
      taskCounts.push(
        this.tasks().filter((task) => task.responsibleContactId === contact.id).length
      );
    }

    const orphanTasks = this.tasks().filter(
      (task) => !this.contacts().some((contact) => contact.id === task.responsibleContactId)
    );

    if (orphanTasks.length > 0) {
      contactLabels.push('Sem contato');
      taskCounts.push(orphanTasks.length);
    }

    if (contactLabels.length === 0) {
      contactLabels.push('Nenhum contato');
      taskCounts.push(0);
    }

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: contactLabels,
        datasets: [
          {
            label: 'Tarefas',
            data: taskCounts,
            backgroundColor: '#2563eb',
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1,
            },
          },
        },
      },
    };

    this.tasksPerContactChart?.destroy();
    this.tasksPerContactChart = new Chart(canvas, config);
  }

  private renderContactsChart(): void {
    const canvas = this.contactsChartCanvas?.nativeElement;
    if (!canvas) {
      return;
    }

    const contactsWithTasks = this.contacts().filter((contact) =>
      this.tasks().some((task) => task.responsibleContactId === contact.id)
    ).length;

    const contactsWithoutTasks = this.totalContacts - contactsWithTasks;

    const config: ChartConfiguration<'pie'> = {
      type: 'pie',
      data: {
        labels: ['Com tarefas', 'Sem tarefas'],
        datasets: [
          {
            data: [contactsWithTasks, contactsWithoutTasks],
            backgroundColor: ['#1d4ed8', '#cbd5e1'],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    };

    this.contactsChart?.destroy();
    this.contactsChart = new Chart(canvas, config);
  }

  private destroyCharts(): void {
    this.statusChart?.destroy();
    this.tasksPerContactChart?.destroy();
    this.contactsChart?.destroy();
  }
}
