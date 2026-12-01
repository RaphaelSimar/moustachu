// sanity/schemaTypes/faqType.ts
import { HelpCircleIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const faqType = defineType({
    name: "faq",
    title: "Question FAQ",
    type: "document",
    icon: HelpCircleIcon,
    fields: [
        defineField({
            name: "question",
            title: "Question",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "answer",
            title: "Réponse",
            type: "array",
            of: [
                defineArrayMember({
                    type: "block",
                    styles: [{ title: "Normal", value: "normal" }],
                    lists: [{ title: "Puces", value: "bullet" }],
                    marks: {
                        decorators: [
                            { title: "Gras", value: "strong" },
                            { title: "Italique", value: "em" },
                            { title: "Souligné", value: "underline" },
                        ],
                        annotations: [
                            {
                                name: "link",
                                type: "object",
                                title: "Lien",
                                fields: [
                                    defineField({
                                        name: "href",
                                        type: "url",
                                        title: "URL",
                                        validation: (rule) =>
                                            rule.required().uri({
                                                scheme: ["http", "https", "mailto", "tel"],
                                            }),
                                    }),
                                ],
                            },
                        ],
                    },
                }),
            ],
            validation: (rule) => rule.required().min(1),
        }),
        defineField({
            name: "icon",
            title: "Icône (SVG)",
            type: "image",
            options: { accept: ".svg,image/svg+xml" },
            description:
                "Fichier SVG carré, de préférence avec le trait en vert foncé (la couleur ne peut pas être changée par le site). Si vide, une icône par défaut est utilisée.",
        }),
        defineField({
            name: "showOnLanding",
            title: "Afficher sur la page d'accueil",
            type: "boolean",
            initialValue: false,
        }),
        defineField({
            name: "order",
            title: "Ordre d'apparition",
            type: "number",
            description:
                "Plus le chiffre est petit, plus la question est haute. Astuce : numérote de 10 en 10 (10, 20, 30…) pour pouvoir en insérer une entre deux plus tard.",
            initialValue: 100,
            validation: (rule) => rule.required().integer().min(0),
        }),
    ],
    orderings: [
        {
            title: "Ordre d'apparition",
            name: "orderAsc",
            by: [{ field: "order", direction: "asc" }],
        },
    ],
    preview: {
        select: {
            title: "question",
            order: "order",
            landing: "showOnLanding",
            media: "icon",
        },
        prepare: ({ title, order, landing, media }) => ({
            title,
            subtitle: `#${order}${landing ? " · Page d'accueil" : ""}`,
            media,
        }),
    },
});