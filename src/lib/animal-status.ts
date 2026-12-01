// lib/animal-status.ts
export const ANIMAL_STATUSES = {
    adoption: {
        label: "À l'adoption",
        ribbon: "bg-green-700",
        info: null,
    },
    reserved: {
        label: "Réservé",
        ribbon: "bg-amber-600",
        info: "Cet animal est réservé par une famille. Si l'adoption ne se concrétise pas, il redeviendra disponible : n'hésitez pas à nous contacter.",
    },
    pending: {
        label: "Mis(e) en règle",
        ribbon: "bg-sky-700",
        info: "Cet animal est en attente de vaccin ou de stérilisation, et de stabilisation de sa santé, avant de pouvoir être adopté.",
    },
    fald: {
        label: "FALD",
        ribbon: "bg-rose-600",
        info: "Famille d'Accueil Longue Durée : cet animal vit chez une famille d'accueil qui l'accompagne sur la durée.",
    },
} as const;

export type AnimalStatus = keyof typeof ANIMAL_STATUSES;

// Ordre d'affichage dans la liste : l'adoption en premier
export const STATUS_ORDER: AnimalStatus[] = [
    "adoption",
    "reserved",
    "pending",
    "fald",
];