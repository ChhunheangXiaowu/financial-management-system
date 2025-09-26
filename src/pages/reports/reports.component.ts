import { ChangeDetectionStrategy, Component, ElementRef, inject, AfterViewInit, ViewChild, computed, effect, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FinancialService } from '../../services/financial.service';
import * as d3 from 'd3';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './reports.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent implements AfterViewInit {
  financialService = inject(FinancialService);
  
  @ViewChild('incomeExpenseChart') private chartContainer!: ElementRef;
  @ViewChild('expenseCategoryChart') private pieChartContainer!: ElementRef;

  private viewInitialized = signal(false);

  categorySpending = computed(() => {
      const spending = new Map<string, number>();
      this.financialService.expenses().forEach(exp => {
          spending.set(exp.category, (spending.get(exp.category) || 0) + exp.amount);
      });
      return Array.from(spending.entries()).map(([name, value]) => ({ name, value }));
  });

  constructor() {
    effect(() => {
        if (this.viewInitialized() && this.financialService.transactions().length > 0) {
            this.createBarChart();
        }
    });

    effect(() => {
        if (this.viewInitialized() && this.categorySpending().length > 0) {
            this.createPieChart();
        }
    });
  }

  ngAfterViewInit() {
    this.viewInitialized.set(true);
  }

  private clearChart(elementRef: ElementRef) {
    if (elementRef) {
      d3.select(elementRef.nativeElement).selectAll('*').remove();
    }
  }

  private createBarChart() {
    this.clearChart(this.chartContainer);
    const data = [
      { label: 'Income', value: this.financialService.totalIncome() },
      { label: 'Expenses', value: this.financialService.totalExpenses() },
    ];

    const element = this.chartContainer.nativeElement;
    const margin = { top: 20, right: 20, bottom: 30, left: 60 };
    const width = element.clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3.select(element).append('svg')
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);
      
    const x = d3.scaleBand()
      .range([0, width])
      .domain(data.map(d => d.label))
      .padding(0.4);

    const y = d3.scaleLinear()
      .range([height, 0])
      .domain([0, d3.max(data, d => d.value) as number]);

    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x));

    svg.append('g')
      .call(d3.axisLeft(y).tickFormat(d3.format("$,.0f")));

    svg.selectAll('.bar')
      .data(data)
      .enter().append('rect')
      .attr('class', 'bar')
      .attr('x', d => x(d.label) as number)
      .attr('width', x.bandwidth())
      .attr('y', d => y(d.value))
      .attr('height', d => height - y(d.value))
      .attr('fill', d => d.label === 'Income' ? '#10B981' : '#EF4444');
  }

  private createPieChart() {
    this.clearChart(this.pieChartContainer);
    const data = this.categorySpending();
    if(data.length === 0) return;

    const element = this.pieChartContainer.nativeElement;
    const width = element.clientWidth;
    const height = 300;
    const radius = Math.min(width, height) / 2;

    const svg = d3.select(element).append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const pie = d3.pie<{name: string, value: number}>().value(d => d.value);
    const data_ready = pie(data);

    const arc = d3.arc().innerRadius(0).outerRadius(radius);

    svg.selectAll('path')
      .data(data_ready)
      .enter()
      .append('path')
      .attr('d', arc as any)
      .attr('fill', (d) => color(d.data.name))
      .attr('stroke', 'white')
      .style('stroke-width', '2px');
    
    svg.selectAll('text')
      .data(data_ready)
      .enter()
      .append('text')
      .text(d => d.data.name)
      .attr('transform', d => `translate(${arc.centroid(d as any)})`)
      .style('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('fill', 'white');
  }
}
