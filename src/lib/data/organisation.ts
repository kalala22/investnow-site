// Données fictives. À remplacer par l'appel à l'API AdonisJS.

import {
  accueil,
  contact,
  coordonnees,
  enSavoirPlus,
  makizar,
  newsletter,
  nosActions,
} from "@/content/organisation";

export async function getCoordonnees(): Promise<typeof coordonnees> {
  return coordonnees;
}

export async function getAccueil(): Promise<typeof accueil> {
  return accueil;
}

export async function getEnSavoirPlus(): Promise<typeof enSavoirPlus> {
  return enSavoirPlus;
}

export async function getMakizar(): Promise<typeof makizar> {
  return makizar;
}

export async function getNosActions(): Promise<typeof nosActions> {
  return nosActions;
}

export async function getContact(): Promise<typeof contact> {
  return contact;
}

export async function getNewsletter(): Promise<typeof newsletter> {
  return newsletter;
}
