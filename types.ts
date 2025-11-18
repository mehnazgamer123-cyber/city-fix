
export enum ComplaintType {
  POTHOLE = 'Pothole',
  GARBAGE = 'Garbage',
  STREETLIGHT = 'Streetlight',
}

export enum Priority {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High',
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface Complaint {
  id: string;
  type: ComplaintType;
  description: string;
  image?: string;
  location: Location | null;
  priority: Priority;
  suggestedAction: string;
}
