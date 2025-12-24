import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NetworkService } from '../../services/network.service';

@Component({
  selector: 'app-connections',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header">
          <h4>My Connections</h4>
        </div>
        <div class="card-body">
          <div *ngIf="connections.length === 0" class="text-center py-5">
            <p>No connections yet</p>
          </div>
          <div *ngFor="let connection of connections" class="card mb-2">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6>User ID: {{ connection.connectedUserId }}</h6>
                  <p class="text-muted mb-0">Status: {{ connection.status }}</p>
                </div>
                <button *ngIf="connection.status === 'PENDING'" 
                        class="btn btn-sm btn-primary"
                        (click)="acceptConnection(connection.id)">
                  Accept
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ConnectionsComponent implements OnInit {
  connections: any[] = [];
  currentUser: any;

  constructor(
    private authService: AuthService,
    private networkService: NetworkService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadConnections();
  }

  loadConnections() {
    this.networkService.getConnections(this.currentUser.id).subscribe({
      next: (response) => {
        if (response.success) {
          this.connections = response.data;
        }
      }
    });
  }

  acceptConnection(connectionId: number) {
    this.networkService.acceptConnection(connectionId, this.currentUser.id).subscribe({
      next: () => this.loadConnections()
    });
  }
}

