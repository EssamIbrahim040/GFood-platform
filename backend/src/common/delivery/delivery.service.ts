import { Injectable } from '@nestjs/common';

@Injectable()
export class DeliveryService {
  private readonly BASE_FEE = 3.0;
  private readonly RATE_PER_KM = 1.5;

  calculateDeliveryFee(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    origin: { lat: number; lng: number },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    destination: { lat: number; lng: number },
  ): number {
    // Mock distance calculation (e.g., Euclidean distance or random for MVP)
    // In production, use Google Maps Distance Matrix API
    const distanceKm = this.calculateMockDistance();

    return this.BASE_FEE + distanceKm * this.RATE_PER_KM;
  }

  private calculateMockDistance(): number {
    // Simple mock: return a random distance between 1 and 10km
    return Math.floor(Math.random() * 10) + 1;
  }
}
