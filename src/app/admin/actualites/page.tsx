import type { Metadata } from "next";

import { Button, Chip } from "@/components/ui";
import { AdminIntro, AdminPage, AdminTable, TableLink, Td, Th } from "@/components/espace";
import { getArticles } from "@/lib/data";
import type { ArticleAvecCategorie } from "@/lib/types";

export const metadata: Metadata = { title: "Actualités" };

function Etat({ article }: { article: ArticleAvecCategorie }) {
  if (article.etat === "brouillon") {
    return (
      <Chip variant="pending" className="bg-white">
        Brouillon
      </Chip>
    );
  }
  return <Chip variant="positive">{article.aLaUne ? "Publié · à la une" : "Publié"}</Chip>;
}

export default async function AdminActualitesPage() {
  const articles = await getArticles({ publiesSeulement: false });

  return (
    <AdminPage>
      <AdminIntro
        title="Actualités"
        lead="Rédigez, modifiez et publiez les articles de la page Actualités."
        action={
          <Button href="/admin/actualites/nouveau" size="lg" icon="arrow">
            Écrire un article
          </Button>
        }
      />

      <AdminTable minWidth={860} caption="Articles">
        <thead>
          <tr>
            <Th>Titre</Th>
            <Th>Catégorie</Th>
            <Th>Date</Th>
            <Th>État</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article.id}>
              <Td strong>{article.titre}</Td>
              <Td label="Catégorie">{article.categorieDetail.etiquette}</Td>
              {article.etat === "publie" && article.date ? (
                <Td label="Date">{article.date}</Td>
              ) : (
                <Td label="Date" muted>Non publié</Td>
              )}
              <Td label="État">
                <Etat article={article} />
              </Td>
              <Td>
                <TableLink href={`/admin/actualites/${article.id}`}>Modifier</TableLink>
              </Td>
            </tr>
          ))}
        </tbody>
      </AdminTable>
    </AdminPage>
  );
}
