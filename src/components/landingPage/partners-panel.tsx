import { Link as Link2Icon } from "lucide-react";
import Image from "next/image";

import dessinsSolidaires from "@/assets/partners/dessins-solidaires.jpg";
import onlyVet from "@/assets/partners/only-vet.png";
import osteopathe from "@/assets/partners/osteopathe.jpg";
import urgencesNacs from "@/assets/partners/urgences-nacs.jpg";
import { Title } from "../title";

export function PartnersPanel() {
  return (
    <section className="w-full bg-primary-500 px-5 py-12 sm:px-10 lg:px-28 lg:py-20">
      <div className="flex flex-col gap-8 sm:gap-12">
        <div className="flex items-center gap-4 sm:gap-6">
          <Link2Icon
            className="h-10 w-10 shrink-0 text-white sm:h-12 sm:w-12"
            strokeWidth={3}
          />
          <Title color="text-white">Nos partenaires</Title>
        </div>

        <div className="grid grid-cols-1 gap-x-20 gap-y-12 lg:grid-cols-2 lg:gap-y-24">
          {/* OnlyVet */}
          <div className="relative flex min-h-36 items-center rounded-3xl bg-white py-5 pl-28 pr-4 shadow-2xl sm:min-h-40 sm:pl-40 sm:pr-10">
            <div className="absolute -left-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white p-4 shadow-2xl sm:-left-10 sm:h-44 sm:w-44 sm:p-8">
              <Image
                src={onlyVet}
                alt="OnlyVet"
                width={180}
                height={180}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-500 sm:text-3xl">
                OnlyVet
              </h3>
              <p className="mt-2 text-sm font-medium leading-tight text-primary-700 sm:text-xl">
                Le Docteur Graham Zoller et son équipe suivent nos NACs toute
                l'année
              </p>
            </div>
          </div>

          {/* Ostéopathe */}
          <div className="relative flex min-h-36 items-center rounded-3xl bg-white py-5 pl-28 pr-4 shadow-2xl sm:min-h-40 sm:pl-40 sm:pr-10">
            <div className="absolute -left-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-2xl sm:-left-10 sm:h-44 sm:w-44">
              <Image
                src={osteopathe}
                alt="Ostéopathe animalier"
                width={180}
                height={180}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-500 sm:text-3xl">
                Ostéopathe
              </h3>
              <p className="mt-2 text-sm font-medium leading-tight text-primary-700 sm:text-xl">
                Sophie Chapperon, une ostéopathe de talent qui soulage nos
                Moustachus
              </p>
            </div>
          </div>

          {/* Collectif Urgence NACs */}
          <div className="relative flex min-h-36 items-center rounded-3xl bg-white py-5 pl-28 pr-4 shadow-2xl sm:min-h-40 sm:pl-40 sm:pr-10">
            <div className="absolute -left-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white p-3 shadow-2xl sm:-left-10 sm:h-44 sm:w-44">
              <Image
                src={urgencesNacs}
                alt="Collectif Urgence NACs"
                width={180}
                height={180}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-500 sm:text-3xl">
                Collectif Urgence NACs
              </h3>
              <p className="mt-2 text-sm font-medium leading-tight text-primary-700 sm:text-xl">
                L'association Moustachu appartient au collectif urgence NACs
              </p>
            </div>
          </div>

          {/* Les dessins solidaires */}
          <div className="relative flex min-h-36 items-center rounded-3xl bg-white py-5 pl-28 pr-4 shadow-2xl sm:min-h-40 sm:pl-40 sm:pr-10">
            <div className="absolute -left-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white shadow-2xl sm:-left-10 sm:h-44 sm:w-44">
              <Image
                src={dessinsSolidaires}
                alt="Les dessins solidaires"
                width={180}
                height={180}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-500 sm:text-3xl">
                Les dessins solidaires
              </h3>
              <p className="mt-2 text-sm font-medium leading-tight text-primary-700 sm:text-xl">
                Une bénévole active qui dessine vos poilus contre un don libre à
                l'association
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
