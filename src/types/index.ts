export type Role =
  | 'USER'
  | 'DOCTOR'
  | 'PHYSIOTHERAPIST'
  | 'NUTRITIONIST'
  | 'GYM_TRAINER'
  | 'ADMIN';

export type SpecialistType =
  | 'DOCTOR'
  | 'PHYSIOTHERAPIST'
  | 'SPORTS_PHYSIOTHERAPIST'
  | 'REHABILITATION_SPECIALIST'
  | 'NUTRITIONIST'
  | 'CLINICAL_NUTRITIONIST'
  | 'GYM_TRAINER'
  | 'PERSONAL_TRAINER'
  | 'STRENGTH_COACH'
  | 'YOGA_MOBILITY_COACH'
  | 'WELLNESS_CONSULTANT'
  | 'SLEEP_COACH'
  | 'POSTURE_SPECIALIST'
  | 'MENTAL_WELLNESS_COACH'
  | 'SENIOR_WELLNESS_SPECIALIST'
  | 'PREVENTIVE_WELLNESS_CONSULTANT'
  | 'CORPORATE_WELLNESS_CONSULTANT';

export type Gender = 'MALE' | 'FEMALE' | 'OTHER';

export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'REJECTED';

export type AppointmentType = 'VIDEO' | 'IN_PERSON';

export type SpecialistStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';

export type PlanType = 'WORKOUT' | 'NUTRITION' | 'PHYSIOTHERAPY' | 'WELLNESS';

export type MetricType =
  | 'WEIGHT'
  | 'BMI'
  | 'STEPS'
  | 'CALORIES'
  | 'WATER'
  | 'WORKOUT'
  | 'PAIN';

export type Severity = 'MILD' | 'MODERATE' | 'SEVERE';
export type AssessmentAccessMode = 'normal' | 'voice' | 'simple' | 'assisted';
export type AssessmentInputMode = 'self' | 'assisted';
export type ConsistencyStatus = 'clear' | 'needs_clarification';

export type ActivityLevel = 'SEDENTARY' | 'LIGHT' | 'MODERATE' | 'ACTIVE' | 'VERY_ACTIVE';

export type SleepQuality = 'POOR' | 'FAIR' | 'GOOD' | 'EXCELLENT';

export type StressLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  avatarUrl?: string;
  dateOfBirth?: string;
  gender?: Gender;
  createdAt: string;
  active: boolean;
  onboarded?: boolean;
}

export interface HealthProfile {
  userId: number;
  fullName?: string;
  dateOfBirth?: string;
  gender?: Gender;
  phone?: string;
  email?: string;
  height?: number;
  weight?: number;
  bmi?: number;
  bloodGroup?: string;
  emergencyContact?: string;
  fitnessGoal?: string;
  dietPreference?: string;
  medicalNotes?: string;
  allergies?: string[];
  conditions?: string[];
  // Personal
  location?: string;
  preferredLanguage?: string;
  // Health
  previousInjuries?: string;
  currentMedications?: string;
  previousSurgeries?: string;
  activityLevel?: ActivityLevel;
  sleepDuration?: string;
  // Lifestyle
  exerciseFrequency?: string;
  workType?: string;
  sittingHours?: string;
  stressLevel?: StressLevel;
  sleepQuality?: SleepQuality;
  waterIntake?: string;
}

export interface HealthConcern {
  id: string;
  label: string;
  category: 'PHYSIOTHERAPY' | 'NUTRITION' | 'FITNESS' | 'WELLNESS' | 'GENERAL';
}

export interface HealthAssessment {
  userId: number;
  mainConcern: string;
  concerns: string[];
  severity: Severity;
  duration: string;
  location?: string;
  symptoms?: string;
  painLevel?: number;
  triggerNotes?: string;
  frequency: string;
  makesBetter: string;
  makesWorse: string;
  previousTreatment: string;
  consultedBefore: boolean;
  additionalInfo: string;
  createdAt: string;
  inputMode?: AssessmentInputMode;
  accessMode?: AssessmentAccessMode;
  language?: string;
  consistencyStatus?: ConsistencyStatus;
  needsImmediateHelp?: boolean;
  severityUncertain?: boolean;
  durationUncertain?: boolean;
}

export interface Specialist {
  id: number;
  userId: number;
  name: string;
  type: SpecialistType;
  specialization: string;
  bio: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  location: string;
  availableToday: boolean;
  availableThisWeek: boolean;
  onlineConsultation: boolean;
  inPerson: boolean;
  verified: boolean;
  avatarUrl: string;
  qualifications: string[];
  certifications: string[];
  services: string[];
  availableDates: string[];
  availableSlots: string[];
  status: SpecialistStatus;
  shortDescription: string;
  languages: string[];
}

export interface Recommendation {
  specialist: Specialist;
  matchScore: number;
  reasons: string[];
}

export interface Review {
  id: number;
  specialistId: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Appointment {
  id: number;
  userId: number;
  specialistId: number;
  specialistName: string;
  specialistType: SpecialistType;
  specialistAvatar?: string;
  date: string;
  time: string;
  type: AppointmentType;
  status: AppointmentStatus;
  notes?: string;
  reason?: string;
  createdAt: string;
}

export interface ConsultationNote {
  id: number;
  appointmentId: number;
  specialistId: number;
  patientId: number;
  observations: string;
  patientConcerns: string;
  recommendedActivities: string;
  followUpDate: string;
  additionalNotes: string;
  createdAt: string;
}

export interface HealthMetric {
  id: number;
  userId: number;
  type: MetricType;
  value: number;
  unit: string;
  recordedAt: string;
}

export interface WorkoutPlan {
  id: number;
  name: string;
  createdBy: string;
  startDate: string;
  endDate: string;
  goals: string[];
  instructions: string;
  exercises: Exercise[];
  progress: number;
}

export interface Exercise {
  id: number;
  name: string;
  sets: number;
  reps: number;
  duration?: number;
  calories?: number;
  completed: boolean;
  day: string;
}

export interface DietPlan {
  id: number;
  name: string;
  createdBy: string;
  startDate: string;
  endDate: string;
  goals: string[];
  instructions: string;
  dailyCalorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatsTarget: number;
  waterTarget: number;
  meals: Meal[];
  progress: number;
}

export interface Meal {
  id: number;
  name: string;
  type: 'BREAKFAST' | 'LUNCH' | 'SNACK' | 'DINNER';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  completed: boolean;
  items: string[];
}

export interface PhysiotherapyPlan {
  id: number;
  name: string;
  createdBy: string;
  startDate: string;
  endDate: string;
  goals: string[];
  instructions: string;
  exercises: PhysioExercise[];
  progress: number;
}

export interface PhysioExercise {
  id: number;
  name: string;
  reps: number;
  painLevel?: number;
  notes?: string;
  completed: boolean;
  day: string;
}

export interface WellnessPlan {
  id: number;
  name: string;
  createdBy: string;
  startDate: string;
  endDate: string;
  goals: string[];
  instructions: string;
  dailyTasks: WellnessTask[];
  progress: number;
}

export interface WellnessTask {
  id: number;
  name: string;
  completed: boolean;
}

export interface ProgressRecord {
  id: number;
  userId: number;
  date: string;
  weight?: number;
  bmi?: number;
  workoutCompleted?: boolean;
  calories?: number;
  waterIntake?: number;
  steps?: number;
  painLevel?: number;
}

export interface Conversation {
  id: number;
  specialistId: number;
  specialistName: string;
  specialistAvatar?: string;
  specialistType: SpecialistType;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  online: boolean;
}

export interface Message {
  id: number;
  conversationId: number;
  senderId: number;
  senderName: string;
  content: string;
  sentAt: string;
  read: boolean;
}

export interface Notification {
  id: number;
  userId: number;
  type:
    | 'APPOINTMENT_CONFIRMED'
    | 'APPOINTMENT_REMINDER'
    | 'APPOINTMENT_CANCELLED'
    | 'NEW_MESSAGE'
    | 'PLAN_UPDATED'
    | 'PROGRESS_MILESTONE'
    | 'CONSULTATION_STARTING'
    | 'NEW_PLAN'
    | 'FOLLOW_UP_REMINDER';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: Gender;
  avatarUrl?: string;
  goal: string;
  currentPlan: string;
  lastAppointment: string;
  progress: number;
  healthInfo: HealthProfile;
}

export interface AdminStats {
  totalUsers: number;
  totalSpecialists: number;
  totalAppointments: number;
  pendingAppointments: number;
  completedAppointments: number;
  activePlans: number;
  userRegistrations: { month: string; count: number }[];
  appointments: { month: string; count: number }[];
  specialistDistribution: { type: string; count: number }[];
  monthlyActivity: { month: string; users: number; appointments: number }[];
}
