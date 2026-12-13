import * as React from "react"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { graphql } from "gatsby"
import { Link, useTranslation } from "gatsby-plugin-react-i18next"
import { GoFile } from "react-icons/go";


const CVPage = ({ data }) => {
    const { t } = useTranslation()
    const { standard, retina } = data.portrait.childImageSharp

    return (
    <Layout>
        <a href="/files/jiduo_cv.pdf" className="flex h-16 items-center justify-center gap-2 bg-brand-600 font-semibold text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
            <GoFile className="text-2xl" aria-hidden="true" />
            <span className="text-lg">{t('resume.viewPdf')}</span>
        </a>
        <section className="bg-gray-100 dark:bg-slate-800 text-slate-900 dark:text-gray-200">
            <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-16 rounded-xs">
                {/* Header profile */}
                <div className="w-full">
                    <div className="grid md:grid-cols-2 ">
                        <div className="place-self-start">
                            <div className="bg-cover bg-no-repeat rounded-full h-52 w-52">
                                <img src={standard.src} srcSet={`${standard.src} 1x, ${retina.src} 2x`}
                                    width={208} height={208} decoding="async" alt={t('resume.name')}
                                    className="rounded-full h-52 w-52" />
                            </div>
                        </div>
                        <div className="mt-6 grid justify-items-start md:mt-0 md:place-self-end md:justify-items-end md:text-right">
                            <h1 className="text-5xl font-bold lg:text-7xl">{t('resume.name')}</h1>
                            <p className="text-xl mt-5">{t('resume.subtitle')}</p>
                        </div>
                    </div>



                </div>

                <div className="grid md:grid-cols-6 mt-16">
                    <div className="md:col-span-2 place-self-start">

                        <strong className="text-xl font-medium">{t('resume.profiles')}</strong>
                        <ul className="mt-2 mb-10">
                            {["github", "researchgate", "googleScholar"].map(key => (
                                <li key={key} className="mt-1 px-2">
                                    <a className="text-brand-700 hover:underline dark:text-brand-300" href={t(`index.${key}_link`)}>
                                        {t(`index.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <strong className="text-xl font-medium">{t('resume.frameworks')}</strong>
                        <ul className="flex w-full mt-2 mb-10">
                            <li className="px-2 mt-2 w-4/12 bg-brand-600 text-white text-center rounded-tl-lg rounded-bl-lg">Keras
                            </li>
                            <li className="px-2 mt-2 w-4/12 bg-brand-600 text-white text-center">Flutter</li>
                            <li className="px-2 mt-2 w-4/12 bg-brand-700 text-white text-center rounded-tr-lg rounded-br-lg">PyTorch
                            </li>

                        </ul>

                        <strong className="text-xl font-medium">{t('resume.researchInterests')}</strong>
                        <ul className="mt-2 mb-10">
                            {(() => {
                                const r = t('resume.researchList', { returnObjects: true })
                                const arr = Array.isArray(r) ? r : []
                                return arr.map((item, idx) => (<li key={idx} className="px-2 mt-1">{item}</li>))
                            })()}
                        </ul>

                        <strong className="text-xl font-medium">{t('resume.skills')}</strong>
                        <ul className="mt-2 mb-10">
                            {(() => {
                                const s = t('resume.skillsList', { returnObjects: true })
                                const arr = Array.isArray(s) ? s : []
                                return arr.map((item, idx) => (<li key={idx} className="px-2 mt-1">{item}</li>))
                            })()}
                        </ul>

                        
                    </div>
                    <div className="md:col-span-4">
                        <section>
                            <h2 className="text-2xl pb-1 border-b font-semibold">{t('resume.about')}</h2>
                            <p className="mt-4">{t('resume.aboutParagraph')}</p>

                        </section>
                        <section>
                            <h2 className="text-2xl mt-6 pb-1 border-b font-semibold">{t('resume.projects')}</h2>
                            <p className="mt-4">
                                {t('resume.visitProjectsPrefix')} <Link className="text-brand-700
                                 dark:text-brand-300 hover:text-brand-900
                                  dark:hover:text-brand-100" to="/project/">{t('resume.projectsPage')}</Link> {t('resume.visitProjectsSuffix')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl mt-6 pb-1 border-b font-semibold">{t('resume.selectedPublications')}</h2>

                            <p className="mt-2 border-l-8 border-brand-600 dark:border-brand-600 pl-2 bg-brand-50 dark:bg-brand-800 p-4">
                                {t('resume.visitPublicationsPrefix')} <a className="text-brand-700
                                 dark:text-brand-300 hover:text-brand-900
                                  dark:hover:text-brand-100" href="https://scholar.google.com/citations?user=nudc3xUAAAAJ">{t('resume.googleScholar')}</a> {t('resume.visitPublicationsSuffix')}</p>

                            <ul className="mt-1 list-decimal list-inside">
                                <li className="py-2">
                                    <strong className="underline">Jiduo Zhang</strong>, Robert Heinemann, Otto Jan Bakker, Siqi Li, Xiaoyu Xiao, and Yixian Ding. "Minimum Sufficient Signal Condition of Identifying Process Incidence in Stacked Drilling Through Deep Learning." <i>Mechanical Systems and Signal Processing</i>. <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">JCR Q1 TOP</span> <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">中科院一区 TOP</span>
                                </li>
                                <li className="py-2">
                                    <strong className="underline">Zhang, J.</strong>, Heinemann, R, Bakker OJ. (2025). Process incidence monitoring in material identification during drilling stacked structures using support vector machine. The International Journal of Advanced Manufacturing Technology, 136(2), 827-840. <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">JCR Q2</span>
                                </li>
                                <li className="py-2">
                                    <strong className="underline">Zhang, J.</strong>, Heinemann, R, Bakker OJ. (2025). Knot-TPP: A Unified Deep Learning Model for Process Incidence and Tool Wear Monitoring in Stacked Drilling. Journal of Manufacturing and Materials Processing. <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">JCR Q2</span>
                                </li>

                                <li className="py-2">
                                    Sun, Huibin, <strong className="underline">Jiduo Zhang</strong>, Rong Mo, and Xianzhi Zhang. "In-process tool condition forecasting based on a deep learning method." <i>Robotics and Computer-Integrated Manufacturing</i> 64 (2020): 101924. <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">JCR Q1 TOP</span> <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">中科院一区 TOP</span>
                                </li>

                                <li className="py-2">
                                    Sun, Huibin, Junlin Pan, <strong className="underline">Jiduo Zhang</strong>, and Dali Cao. "Non-linear Wiener process–based cutting tool remaining useful life prediction considering measurement variability." <i>The International Journal of Advanced Manufacturing Technology</i> 107, no. 11 (2020): 4493-4502. <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">JCR Q2</span>
                                </li>

                                <li className="py-2">
                                    Sun, Huibing, Junling Pan, <strong className="underline">Jiduo Zhang</strong>, and Rong Mo. "Digital twin model for cutting tools in machining process." <i>Computer Integrated Manufacturing Systems</i> 25, no. 6 (2019): 1474-1480. <span className="text-sm p-1 m-2 bg-brand-600 text-white rounded-sm break-keep">JCR Q1 TOP</span>
                                </li>
                                
                            </ul>


                            
                        </section>
                        
                        <section>
                            <h2 className="text-2xl mt-6 pb-1 border-b font-semibold">{t('resume.education')}</h2>
                            <ul className="mt-2">
                                <li className="pt-4">
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm"><strong className="text-base">The University of Manchester
                                    </strong>2021–2025</p>
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm">PhD in Mechanical Engineering</p>
                                </li>
                                <li className="pt-4">
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm"><strong className="text-base">Northwestern Polytechnical University</strong>2017-2020</p>
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm">MEng in Aircraft Manufacturing<small>GPA 85/100</small></p>
                                </li>
                                <li className="pt-4">
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm"><strong className="text-base">RWTH Aachen University</strong>2016-2017</p>
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm">Research assistant<small>Numerical analysis of friction and pretension effect on composite protruded bolted joints</small></p>
                                </li>
                                <li className="pt-4">
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm"><strong className="text-base">Honors College, Northwestern Polytechnical University</strong>2013-2017</p>
                                    <p className="flex flex-wrap justify-between gap-x-3 text-sm">B.Sc. (Hons) in Aircraft Manufacturing Engineering<small>GPA 85/100</small></p>
                                </li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </section>

    </Layout>
    )
}

/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
export const Head = () => <Seo title="Curriculum Vitae" />

export default CVPage

export const query = graphql`
    query ResumePageQuery($language: String!) {
        portrait: file(sourceInstanceName: {eq: "profile"}, relativePath: {eq: "portrait.jpeg"}) {
            childImageSharp {
                standard: resize(width: 208, height: 208, toFormat: WEBP, quality: 82) { src }
                retina: resize(width: 416, height: 416, toFormat: WEBP, quality: 82) { src }
            }
        }
        locales: allLocale(filter: {language: {eq: $language}}) {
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
