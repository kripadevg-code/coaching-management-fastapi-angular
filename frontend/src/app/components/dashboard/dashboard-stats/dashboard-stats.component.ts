import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService, DashboardStats } from '../../../services/dashboard.service';

@Component({
  selector: 'app-dashboard-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-stats">
      <div class="stats-grid" *ngIf="stats">
        <div class="stat-card">
          <div class="stat-icon">👨‍🎓</div>
          <div class="stat-info">
            <h3>{{ stats.totals.students }}</h3>
            <p>Total Students</p>
            <span class="stat-change">+{{ stats.recent_activity.new_students }} this month</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">👨‍🏫</div>
          <div class="stat-info">
            <h3>{{ stats.totals.teachers }}</h3>
            <p>Total Teachers</p>
            <span class="stat-change">+{{ stats.recent_activity.new_teachers }} this month</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📚</div>
          <div class="stat-info">
            <h3>{{ stats.totals.courses }}</h3>
            <p>Total Courses</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📊</div>
          <div class="stat-info">
            <h3>{{ stats.attendance.attendance_rate }}%</h3>
            <p>Attendance Rate</p>
            <span class="stat-change">Last 7 days</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <div class="stat-info">
            <h3>₹{{ stats.fees.recent_revenue | number }}</h3>
            <p>Revenue</p>
            <span class="stat-change">Last 30 days</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📋</div>
          <div class="stat-info">
            <h3>{{ stats.totals.batches }}</h3>
            <p>Active Batches</p>
            <span class="stat-change">+{{ stats.recent_activity.new_batches }} this month</span>
          </div>
        </div>
      </div>
      
      <div class="loading" *ngIf="!stats">
        <p>Loading dashboard statistics...</p>
      </div>
      
      <div class="error" *ngIf="error">
        <p>{{ error }}</p>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-stats {
      padding: 20px 0;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }
    
    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 15px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s;
    }
    
    .stat-card:hover {
      transform: translateY(-2px);
    }
    
    .stat-icon {
      font-size: 32px;
      opacity: 0.9;
    }
    
    .stat-info {
      flex: 1;
    }
    
    .stat-info h3 {
      margin: 0 0 5px 0;
      font-size: 28px;
      font-weight: bold;
    }
    
    .stat-info p {
      margin: 0 0 5px 0;
      font-size: 16px;
      opacity: 0.9;
    }
    
    .stat-change {
      font-size: 12px;
      opacity: 0.8;
    }
    
    .loading, .error {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    
    .error {
      color: #dc3545;
    }
  `]
})
export class DashboardStatsComponent implements OnInit {
  stats: DashboardStats | null = null;
  error: string | null = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (err) => {
        this.error = 'Failed to load dashboard statistics';
        console.error('Dashboard stats error:', err);
      }
    });
  }
}