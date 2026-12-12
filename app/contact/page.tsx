import Header from "@/components/header";
import Contact from "@/components/contact";

export default function ContactPage() {
  return (
    <>
      <Header />
      {/* Le composant Contact contient DÉJÀ les 2 cartes (infos + formulaire) */}
      <Contact />
    </>
  );
}