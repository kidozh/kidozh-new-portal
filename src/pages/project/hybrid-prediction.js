import * as React from "react"
import { graphql } from "gatsby"
import { Link, useTranslation } from "gatsby-plugin-react-i18next"
import Layout from "../../components/layout"
import Seo from "../../components/seo"
import CIRPICMELogo from "../../images/project/tpp/cirp-icme-logo.webp"
import CSCLogo from "../../images/project/china-scholarship-logo.jpg"

const paper = "https://doi.org/10.1016/j.procir.2026.01.174"

export default function HybridPredictionPage() {
  const { t } = useTranslation()
  return (
    <Layout>
      <section className="bg-gray-50 px-6 py-16 text-center dark:bg-stone-800 sm:py-24">
        <p className="text-xl font-medium text-slate-700 dark:text-slate-200">
          {t("project.hybrid.label")}
        </p>
        <h1 className="text-brand-800 dark:text-brand-200 mx-auto mt-3 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
          {t("project.hybrid.title")}
        </h1>
        <p className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-1 font-semibold text-gray-700 dark:text-gray-200">
          <Link className="hover:underline" to="/resume/">
            {t("resume.name")}
          </Link>
          <a
            className="hover:underline"
            href="https://research.manchester.ac.uk/en/persons/robert.heinemann"
          >
            Robert Heinemann
          </a>
          <a
            className="hover:underline"
            href="https://research.manchester.ac.uk/en/persons/ottojan.bakker"
          >
            Otto Jan Bakker
          </a>
        </p>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          {t("project.hybrid.affiliation")}
        </p>
        <a
          className="bg-brand-700 hover:bg-brand-800 mt-8 inline-block rounded-full px-6 py-3 font-medium text-white"
          href={paper}
        >
          {t("project.hybrid.read")}
        </a>
      </section>
      <section className="bg-white px-6 py-14 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-slate-700 dark:text-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">
            {t("project.hybrid.question")}
          </h2>
          <p>{t("project.hybrid.summary")}</p>
          <p>{t("project.hybrid.stages")}</p>
          <div className="flex flex-wrap items-center gap-5 border-t border-slate-200 pt-7 dark:border-slate-700">
            <img
              loading="lazy"
              width={90}
              height={63}
              className="rounded"
              src={CIRPICMELogo}
              alt="CIRP ICME"
            />
            <div className="min-w-48 flex-1">
              <a
                href={paper}
                className="text-brand-800 dark:text-brand-300 font-semibold hover:underline"
              >
                {t("project.hybrid.publication")}
              </a>
              <p className="mt-1 text-base">
                Procedia CIRP 138 (2026), 1009–1014
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-brand-50 text-brand-950 dark:text-brand-100 px-6 py-8 dark:bg-stone-800">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-5">
          <a href="https://www.csc.edu.cn/">
            <img
              loading="lazy"
              width={80}
              height={66}
              className="rounded"
              src={CSCLogo}
              alt="CSC"
            />
          </a>
          <p className="min-w-44 flex-1">{t("project.hybrid.thanks")}</p>
          <Link
            to="/contact/"
            className="font-semibold underline underline-offset-4"
          >
            {t("project.hybrid.contact")}
          </Link>
        </div>
      </section>
    </Layout>
  )
}

export const Head = ({ data }) => {
  const translation = data.locales.edges.find(
    ({ node }) => node.ns === "translation"
  )
  const messages = JSON.parse(translation.node.data)
  return (
    <Seo
      title={messages.project.hybrid.publication}
      description={messages.project.hybrid.summary}
    />
  )
}

export const query = graphql`
  query HybridPredictionPageQuery($language: String!) {
    locales: allLocale(filter: { language: { eq: $language } }) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`
