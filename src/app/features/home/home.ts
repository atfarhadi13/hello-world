import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ServiceCardComponent } from '../../shared/service-card/service-card';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ServiceCardComponent, NgFor],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  services = Array.from({ length: 6 }).map((_, i) => ({
  id: `svc-${i+1}`,
  title: `Service ${i+1}`,
  description: 'Short description of the service.',
  imageSrc: 'assets/services/istockphoto-517188688-612x612.jpg'
}));

  onQtyChange(item: any, qty: number) {

}
}
