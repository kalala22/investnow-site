// Gabarit de l'e-mail « Le lien de votre session est disponible » (maquette Email-lien-session).
// C'est un e-mail : tableaux HTML, styles en ligne, 680 px de large au plus, pas de Tailwind.
// Envoyé à chaque inscrit quand l'admin ajoute ou modifie le lien, ou le renvoie.

import type { CSSProperties } from "react";

const INK = "#0B0B0C";
const WHITE = "#FFFFFF";
const ACCENT = "#12FF00";
const SURFACE = "#F5F5F7";
const MUTED = "#55565A";
const LINE_STRONG = "#DCDCE1";
const FONT = "Inter, 'Helvetica Neue', Arial, sans-serif";
const FONT_DISPLAY = "'Inter Tight', 'Helvetica Neue', Arial, sans-serif";

export type LienSessionEmailProps = {
  prenom: string;
  /** Intitulé de la session, par exemple « Gestion de projet » ou « Langues : anglais ». */
  intitule: string;
  dates: string;
  horaires: string;
  formateur: string;
  /** Lien Google Meet ou Zoom. Le bouton n'a d'adresse que si c'est une vraie URL. */
  lienConnexion: string;
  /** Adresse absolue du logo (fond clair) au moment de l'envoi. */
  logoSrc?: string;
};

/** Objet de l'e-mail. */
export function objetLienSession(intitule: string): string {
  return `Le lien de votre session ${intitule} est disponible`;
}

const paragraphe: CSSProperties = { margin: "22px 0 0", fontFamily: FONT, fontSize: 17, lineHeight: 1.5, color: INK };
const note: CSSProperties = { ...paragraphe, fontSize: 15, color: MUTED };

/** Corps de l'e-mail, à placer dans le <body> du message. */
export function LienSessionEmail({
  prenom,
  intitule,
  dates,
  horaires,
  formateur,
  lienConnexion,
  logoSrc = "/brand/logo-investnow.png",
}: LienSessionEmailProps) {
  const url = /^https?:\/\//i.test(lienConnexion) ? lienConnexion : undefined;
  const details = [
    { terme: "Formation", valeur: intitule },
    { terme: "Dates", valeur: dates },
    { terme: "Horaires", valeur: horaires },
    { terme: "Formateur", valeur: formateur },
  ];

  return (
    <table
      role="presentation"
      lang="fr"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      border={0}
      style={{ width: "100%", backgroundColor: SURFACE, borderCollapse: "collapse" }}
    >
      <tbody>
        <tr>
          <td align="center" style={{ padding: "32px 16px" }}>
            <table
              role="presentation"
              width={616}
              cellPadding={0}
              cellSpacing={0}
              border={0}
              style={{ width: "100%", maxWidth: 616, borderCollapse: "collapse" }}
            >
              <tbody>
                <tr>
                  {/* Marges latérales de 28 px : le bouton tient sur une ligne dès 360 px de large. */}
                  <td style={{ padding: "40px 28px", backgroundColor: WHITE, borderRadius: 24, textAlign: "left" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- e-mail : pas de next/image */}
                    <img
                      src={logoSrc}
                      alt="Investnow"
                      height={26}
                      style={{ display: "block", height: 26, width: "auto", border: 0 }}
                    />
                    <h1
                      style={{
                        margin: "34px 0 0",
                        fontFamily: FONT_DISPLAY,
                        fontWeight: 700,
                        fontSize: 36,
                        lineHeight: 1.08,
                        letterSpacing: "-0.02em",
                        color: INK,
                      }}
                    >
                      Le lien de votre session est disponible.
                    </h1>
                    <p style={paragraphe}>Bonjour {prenom},</p>
                    <p style={paragraphe}>
                      Le lien de connexion de votre session de formation vient d&apos;être ajouté. Le cours
                      a lieu en direct, en ligne.
                    </p>

                    <table
                      role="presentation"
                      width="100%"
                      cellPadding={0}
                      cellSpacing={0}
                      border={0}
                      style={{
                        width: "100%",
                        marginTop: 22,
                        backgroundColor: SURFACE,
                        borderRadius: 16,
                        borderCollapse: "separate",
                      }}
                    >
                      <tbody>
                        <tr>
                          <td style={{ padding: "6px 20px" }}>
                            <table
                              role="presentation"
                              width="100%"
                              cellPadding={0}
                              cellSpacing={0}
                              border={0}
                              style={{ width: "100%", borderCollapse: "collapse" }}
                            >
                              <tbody>
                                {details.map((ligne, index) => {
                                  const filet = index > 0 ? `1px solid ${LINE_STRONG}` : "none";
                                  // Libellé au-dessus de la valeur : lisible sur téléphone sans media query
                                  // (beaucoup de clients mail les ignorent).
                                  return (
                                    <tr key={ligne.terme}>
                                      <td
                                        style={{
                                          padding: "12px 0",
                                          borderTop: filet,
                                          fontFamily: FONT,
                                          lineHeight: 1.5,
                                        }}
                                      >
                                        <span style={{ display: "block", fontSize: 14, color: MUTED }}>
                                          {ligne.terme}
                                        </span>
                                        <span style={{ display: "block", fontSize: 16, fontWeight: 600, color: INK }}>
                                          {ligne.valeur}
                                        </span>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <table
                      role="presentation"
                      cellPadding={0}
                      cellSpacing={0}
                      border={0}
                      style={{ marginTop: 22, borderCollapse: "separate" }}
                    >
                      <tbody>
                        <tr>
                          <td style={{ backgroundColor: INK, borderRadius: 999 }}>
                            <a
                              href={url}
                              style={{
                                display: "inline-block",
                                padding: "10px 10px 10px 24px",
                                whiteSpace: "nowrap",
                                fontFamily: FONT,
                                fontSize: 17,
                                fontWeight: 600,
                                lineHeight: "40px",
                                color: WHITE,
                                textDecoration: "none",
                              }}
                            >
                              Rejoindre la session
                              <span
                                aria-hidden="true"
                                style={{
                                  display: "inline-block",
                                  width: 40,
                                  height: 40,
                                  marginLeft: 12,
                                  borderRadius: 20,
                                  backgroundColor: ACCENT,
                                  color: INK,
                                  fontSize: 20,
                                  lineHeight: "40px",
                                  textAlign: "center",
                                  verticalAlign: "middle",
                                }}
                              >
                                &#8599;
                              </span>
                            </a>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <p style={{ ...note, overflowWrap: "anywhere", wordBreak: "break-word" }}>
                      Si le bouton ne fonctionne pas, copiez ce lien dans votre navigateur&nbsp;:{" "}
                      {url ? (
                        <a href={url} style={{ color: INK, textDecoration: "underline" }}>
                          {url}
                        </a>
                      ) : (
                        lienConnexion
                      )}
                    </p>
                    <p style={note}>Vous retrouvez aussi ce lien à tout moment dans Mon espace.</p>
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "20px 8px 0",
                      fontFamily: FONT,
                      fontSize: 13,
                      lineHeight: 1.5,
                      color: MUTED,
                      textAlign: "left",
                    }}
                  >
                    Vous recevez cet e-mail parce que vous êtes inscrit à cette session sur le site
                    d&apos;Investnow. Investnow · Kinshasa, République démocratique du Congo
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
