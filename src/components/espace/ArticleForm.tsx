import { Breadcrumb, Button, Card, Checkbox, Heading, Select, TextInput, Textarea } from "@/components/ui";
import type { ArticleAvecCategorie, CategorieArticle } from "@/lib/types";

import { enregistrerArticle, supprimerArticle } from "./actions-admin";
import { AdminPage } from "./AdminPage";

export type ArticleFormProps = {
  /** Article à modifier ; absent pour un nouvel article. */
  article?: ArticleAvecCategorie;
  categories: CategorieArticle[];
};

/** Formulaire d'article (maquette Admin-article), commun à la création et à la modification. */
export function ArticleForm({ article, categories }: ArticleFormProps) {
  const titre = article ? "Modifier l'article" : "Écrire un article";

  return (
    <AdminPage variant="detail" narrow>
      <Breadcrumb items={[{ label: "Actualités", href: "/admin/actualites" }, { label: titre }]} />
      <Heading level="page">{titre}</Heading>

      <form action={enregistrerArticle} className="flex flex-col gap-6">
        {article ? <input type="hidden" name="id" value={article.id} /> : null}

        <Card as="section" tone="white" padding="roomy" gap={5} aria-labelledby="aa-titre-article">
          <Heading level="card" id="aa-titre-article">
            L&apos;article
          </Heading>
          <TextInput
            id="aa-titre"
            name="titre"
            label="Titre"
            required
            autoComplete="off"
            placeholder="[Titre de l'article]"
            defaultValue={article?.titre}
          />
          <Select
            id="aa-categorie"
            name="categorie"
            label="Catégorie"
            autoComplete="off"
            defaultValue={article?.categorie}
          >
            {categories.map((categorie) => (
              <option key={categorie.id} value={categorie.id}>
                {categorie.libelleAdmin}
              </option>
            ))}
          </Select>

          <div className="flex flex-col gap-2">
            <label htmlFor="aa-photo" className="text-small font-semibold">
              Photo
            </label>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-field border border-dashed border-input-border px-6 py-5">
              <span id="aa-photo-aide" className="text-small text-muted">
                Photo de l&apos;article, au format paysage
              </span>
              <span>
                <input
                  id="aa-photo"
                  name="photo"
                  type="file"
                  accept="image/*"
                  aria-describedby="aa-photo-aide"
                  className="peer sr-only"
                />
                <label
                  htmlFor="aa-photo"
                  className="inline-flex min-h-11 items-center justify-center rounded-pill border border-ink bg-white px-5 text-small font-semibold text-ink hover:opacity-80 peer-focus-visible:shadow-[0_0_0_2px_var(--color-white)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink"
                >
                  Choisir une photo
                </label>
              </span>
            </div>
          </div>

          <Textarea
            id="aa-texte"
            name="texte"
            label="Texte"
            rows={10}
            autoComplete="off"
            placeholder="[Texte de l'article]"
            defaultValue={article?.texte.join("\n\n")}
            className="min-h-[260px]"
          />
        </Card>

        <Card as="section" tone="white" padding="roomy" aria-labelledby="aa-titre-publication">
          <Heading level="card" id="aa-titre-publication">
            La publication
          </Heading>
          <TextInput
            id="aa-date"
            name="date"
            type="date"
            label="Date de publication"
            autoComplete="off"
            fieldClassName="max-w-80"
          />
          <Checkbox
            id="aa-une"
            name="aLaUne"
            label="Mettre cet article à la une"
            hint="L'article à la une s'affiche en tête de la page Actualités. Les trois derniers articles publiés apparaissent sur l'accueil."
            defaultChecked={article?.aLaUne}
            hintAlign="start"
            className="[&_label]:font-medium"
          />
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button type="submit" name="intention" value="publier" size="lg">
              Publier
            </Button>
            <Button type="submit" name="intention" value="brouillon" variant="outline" size="lg" className="px-6">
              Enregistrer comme brouillon
            </Button>
            <Button href="/admin/actualites" variant="link" size="sm">
              Annuler
            </Button>
          </div>
          {article ? (
            <Button
              type="submit"
              formAction={supprimerArticle}
              formNoValidate
              variant="link"
              size="sm"
              className="text-muted"
            >
              Supprimer l&apos;article
            </Button>
          ) : null}
        </div>
      </form>
    </AdminPage>
  );
}
