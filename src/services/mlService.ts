import { MLPrediction, Patient } from '../types';

export class MLService {
  // Simulate ML model prediction for next transfusion date
  static async predictNextTransfusion(patient: Patient): Promise<MLPrediction> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const lastTransfusion = new Date(patient.lastTransfusionDate);
    const daysSinceLastTransfusion = Math.floor((Date.now() - lastTransfusion.getTime()) / (1000 * 60 * 60 * 24));
    
    // Mock ML algorithm based on thalassemia type and hemoglobin level
    let nextTransfusionDays = 21; // Default 3 weeks
    let confidence = 0.85;
    let factors: string[] = [];

    switch (patient.thalassemiaType) {
      case 'beta':
        nextTransfusionDays = 14; // More frequent for beta thalassemia
        factors.push('Beta thalassemia requires frequent transfusions');
        break;
      case 'alpha':
        nextTransfusionDays = 28; // Less frequent for alpha thalassemia
        factors.push('Alpha thalassemia allows longer intervals');
        break;
      case 'delta':
        nextTransfusionDays = 21;
        factors.push('Delta thalassemia standard interval');
        break;
      case 'gamma':
        nextTransfusionDays = 35;
        factors.push('Gamma thalassemia allows extended intervals');
        break;
    }

    // Adjust based on hemoglobin level
    if (patient.hemoglobinLevel < 7) {
      nextTransfusionDays = Math.max(7, nextTransfusionDays - 7);
      factors.push('Low hemoglobin level requires earlier transfusion');
      confidence = 0.95;
    } else if (patient.hemoglobinLevel > 10) {
      nextTransfusionDays += 7;
      factors.push('Good hemoglobin level allows extended interval');
      confidence = 0.75;
    }

    // Calculate urgency level based on days until next transfusion
    const daysUntilNext = nextTransfusionDays - daysSinceLastTransfusion;
    let urgencyLevel: 'urgent' | 'have-time' | 'normal' = 'normal';

    if (daysUntilNext <= 3) {
      urgencyLevel = 'urgent';
      factors.push('Critical timeline - transfusion needed within 3 days');
    } else if (daysUntilNext <= 7) {
      urgencyLevel = 'have-time';
      factors.push('Moderate urgency - transfusion needed within a week');
    } else {
      urgencyLevel = 'normal';
      factors.push('Normal timeline - regular transfusion schedule');
    }

    const nextTransfusionDate = new Date();
    nextTransfusionDate.setDate(nextTransfusionDate.getDate() + nextTransfusionDays);

    return {
      nextTransfusionDate: nextTransfusionDate.toISOString(),
      confidence,
      urgencyLevel,
      factors
    };
  }

  // Categorize urgency based on geolocation and other factors
  static categorizeUrgency(
    patient: Patient, 
    prediction: MLPrediction,
    nearbyHospitals: number,
    bloodAvailability: number
  ): 'urgent' | 'have-time' | 'normal' {
    let urgencyScore = 0;

    // Base score from ML prediction
    switch (prediction.urgencyLevel) {
      case 'urgent':
        urgencyScore += 3;
        break;
      case 'have-time':
        urgencyScore += 2;
        break;
      case 'normal':
        urgencyScore += 1;
        break;
    }

    // Adjust based on nearby hospitals
    if (nearbyHospitals < 2) {
      urgencyScore += 1; // Higher urgency if fewer hospitals nearby
    }

    // Adjust based on blood availability
    if (bloodAvailability < 0.3) {
      urgencyScore += 2; // Much higher urgency if blood is scarce
    } else if (bloodAvailability < 0.6) {
      urgencyScore += 1; // Higher urgency if blood is limited
    }

    // Determine final category
    if (urgencyScore >= 4) {
      return 'urgent';
    } else if (urgencyScore >= 2) {
      return 'have-time';
    } else {
      return 'normal';
    }
  }

  // Get nearby hospitals and blood availability
  static async getLocationData(latitude: number, longitude: number) {
    // Simulate API call to get nearby hospitals and blood availability
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock data - in real app, this would call external APIs
    const nearbyHospitals = Math.floor(Math.random() * 5) + 1;
    const bloodAvailability = Math.random(); // 0-1 scale

    return {
      nearbyHospitals,
      bloodAvailability,
      hospitals: [
        { id: '1', name: 'City General Hospital', distance: 2.5, bloodTypes: ['A+', 'B+', 'O+'] },
        { id: '2', name: 'Medical Center', distance: 5.1, bloodTypes: ['A+', 'AB+', 'O-'] },
        { id: '3', name: 'Community Hospital', distance: 8.3, bloodTypes: ['B+', 'O+', 'AB-'] }
      ]
    };
  }
}
