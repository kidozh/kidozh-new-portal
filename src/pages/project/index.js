import * as React from "react"
import Layout from "../../components/layout";
import { Link, useTranslation } from 'gatsby-plugin-react-i18next'
import Seo from "../../components/seo"
import { graphql } from "gatsby"

const ProjectCardLink = ({ to, ...props }) => (
    to.startsWith("/") && !to.startsWith("//")
        ? <Link to={to} {...props} />
        : <a href={to} {...props} />
)

const ProjectPreview = ({ onImage = false }) => {
    const { t } = useTranslation()
    const textColor = onImage
        ? "text-gray-200"
        : "text-gray-600 group-hover:text-gray-950 dark:text-gray-400 dark:group-hover:text-gray-200"
    return (
        <span className={`mb-4 inline-flex items-center gap-4 text-2xl group-hover:font-bold group-focus-visible:font-bold ${textColor}`}>
            {t("project.preview")}
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"
                className={`size-6 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-in-out motion-safe:group-hover:translate-x-4 motion-safe:group-focus-visible:translate-x-4 ${onImage ? "motion-safe:delay-75" : ""}`}>
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" />
            </svg>
        </span>
    )
}

const ProjectCardDark = ({ title, description, link, keywords, image }) => {
    const { standard, large } = image.childImageSharp
    return (
    <ProjectCardLink to={link} className="group relative isolate overflow-hidden rounded-xl bg-gray-800 shadow-lg hover:scale-105 hover:transition-all duration-500 ease-in-out">
            <img src={standard.src} srcSet={`${standard.src} ${standard.width}w, ${large.src} ${large.width}w`}
                sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                loading="lazy" decoding="async" alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/80 to-black/20" />
            <div className="relative px-8 py-12">
                <ProjectPreview onImage />

                <p className="mt-8 text-normal mb-24
             text-gray-200 border-b-brand-700 ">{description}</p>
                <h2 className="text-2xl font-bold text-white">{title}</h2>
                <hr className="h-1 my-8 w-16 mt-2 mb-6 border-2 bg-brand-400 border-brand-400 group-hover:transition-all duration-800 group-hover:w-full
             dark:bg-brand-400 dark:border-brand-400" />

                <p className="mt-4 text-sm font-light text-gray-300">{keywords}</p>
            </div>
        </ProjectCardLink>
    );
}

const ProjectCard = ({ title, description, link, keywords }) => {
    return (
    <ProjectCardLink to={link} className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden
        dark:hover:bg-linear-to-r dark:hover:from-stone-800 dark:hover:to-brand-950
        hover:bg-linear-to-r hover:from-brand-50 hover:to-brand-100
        hover:scale-105
        group hover:transition-all duration-500 ease-in-out">
            <div className="px-8 py-12">
                <ProjectPreview />

                <p className="mt-8 text-normal mb-24 text-gray-700
             dark:text-gray-200 border-b-brand-700">{description}</p>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{title}</h2>
                <hr className="h-1 my-8 w-16 mt-2 mb-6 bg-brand-500 border-brand-500
             border-2 dark:bg-brand-500 dark:border-brand-500
              dark:group-hover:bg-slate-100 dark:group-hover:border-slate-100 group-hover:transition-all duration-800 group-hover:w-full
               group-hover:bg-brand-700 group-hover:border-brand-700" />

                <p className="mt-4 text-sm font-light text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-200">{keywords}</p>
            </div>
        </ProjectCardLink>
    );
}

const ProjectPage = ({ data }) => {
    const { t } = useTranslation()
    return (
        <Layout>
            <div className="bg-brand-50 dark:bg-stone-950 p-4">
                <section className="bg-gray-50 dark:bg-stone-800 bg-fine-wave-bg-light dark:bg-fine-wave-bg-dark rounded-3xl">
                    <div className="w-full mx-auto max-w-(--breakpoint-xl) px-6 py-16">
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-white ">
                            {t("project.phdTitlePrefix")} <span className="bg-brand-100 dark:bg-brand-950">{t("project.phdUniversity")}</span></h1>
                        <p className="text-normal font-bold text-gray-500 dark:text-gray-200 mt-4 font-normal">{t("project.phdSupervisor")}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                            <ProjectCard
                                title={t("project.cards.minimalDesign.title")}
                                description={t("project.cards.minimalDesign.description")}
                                link="/project/minimal-deep-learning-design/"
                                keywords={t("project.cards.minimalDesign.keywords")}
                            />

                            <ProjectCardDark
                                title={t("project.cards.ebpc.title")}
                                description={t("project.cards.ebpc.description")}
                                link="/project/ebpc"
                                keywords={t("project.cards.ebpc.keywords")}
                                image={data.cloudImage}
                            />

                            <ProjectCardDark
                                title={t("project.cards.msu.title")}
                                description={t("project.cards.msu.description")}
                                link="/project/manchester-unit"
                                keywords={t("project.cards.msu.keywords")}
                                image={data.dnaSignalForm}
                            />

                            <ProjectCard
                                title={t("project.cards.svm.title")}
                                description={t("project.cards.svm.description")}
                                link="https://doi.org/10.1007/s00170-024-14867-z"
                                keywords={t("project.cards.svm.keywords")}

                            />


                            <ProjectCardDark
                                title={t("project.cards.tpp.title")}
                                description={t("project.cards.tpp.description")}
                                link="/project/tpp"
                                keywords={t("project.cards.tpp.keywords")}
                                image={data.galaxyImage}

                            />

                            <ProjectCard
                                title={t("project.cards.hybrid.title")}
                                description={t("project.cards.hybrid.description")}
                                link="/project/hybrid-prediction"
                                keywords={t("project.cards.hybrid.keywords")}

                            />

                        </div>
                    </div>

                    <div className="w-full mx-auto max-w-(--breakpoint-xl) px-6 py-16">
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
                            {t("project.mengTitlePrefix")} <span className="bg-brand-200 dark:bg-brand-700">{t("project.mengUniversity")}</span></h1>
                        <p className="text-normal font-bold text-gray-500 dark:text-gray-200 mt-4 font-normal">{t("project.mengSupervisor")}</p>
                        <div className="flex max-w-(--breakpoint-xl) mt-4 group hover:scale-102 transition-all">
                            <p className="flex flex-auto">
                                <a href="https://www.nwpu.edu.cn" className="hover:transition-all duration-1000 ease-in-out
                            inline-flex justify-center items-center py-1 px-1 pr-4 
                            mb-7 text-sm text-brand-700 bg-brand-100 rounded-full
                            dark:bg-brand-900 dark:text-brand-300 hover:bg-brand-200
                            dark:hover:bg-brand-800">
                                    <span className="text-xs bg-brand-600 rounded-full text-white px-4 py-1.5 mr-3">{t("project.note")}</span> <span className="text-sm font-medium">{t("project.archivedNote")}</span>
                                    <svg aria-hidden="true" className="ml-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path></svg>
                                </a>
                            </p>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                            <ProjectCardDark
                                title={t("project.cards.lstmWear.title")}
                                description={t("project.cards.lstmWear.description")}
                                link="https://www.sciencedirect.com/science/article/abs/pii/S0736584519303655"
                                keywords={t("project.cards.lstmWear.keywords")}
                                image={data.robonauts}
                            />

                            <ProjectCardDark
                                title={t("project.cards.multiCond.title")}
                                description={t("project.cards.multiCond.description")}
                                link="https://arch-blog.kidozh.com/projects/keras_detect_tool_wear/"
                                keywords={t("project.cards.multiCond.keywords")}
                                image={data.drill}
                            />
                            <ProjectCardDark
                                title={t("project.cards.transfer.title")}
                                description={t("project.cards.transfer.description")}
                                link="https://arch-blog.kidozh.com/projects/transfer_learning_NASA/"
                                keywords={t("project.cards.transfer.keywords")}
                                image={data.sparks}
                            />
                            <ProjectCardDark
                                title={t("project.cards.tda.title")}
                                description={t("project.cards.tda.description")}
                                link="https://arch-blog.kidozh.com/projects/keras_detect_tool_wear/visualization.html"
                                keywords={t("project.cards.tda.keywords")}
                                image={data.pulseTrace}
                            />
                            <ProjectCardDark
                                title={t("project.cards.cgan.title")}
                                description={t("project.cards.cgan.description")}
                                link="https://arch-blog.kidozh.com/projects/digital_twins_by_GAN/"
                                keywords={t("project.cards.cgan.keywords")}
                                image={data.windowCover}
                            />

                        </div>
                    </div>

                    <div className="w-full mx-auto max-w-(--breakpoint-xl) px-6 py-16">
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">{t("project.androidHeading")}</h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                            <ProjectCard
                                title={t("project.cards.discuz.title")}
                                description={t("project.cards.discuz.description")}
                                link="https://discuzhub.kidozh.com"
                                keywords={t("project.cards.discuz.keywords")}
                            />

                            <ProjectCard
                                title={t("project.disflyTitle")}
                                description={t("project.disflyDescription")}
                                link={t("project.disflyLink")}
                                keywords={t("project.disflyKeywords")}
                            />

                        </div>


                    </div>
                </section>
            </div>

        </Layout>
    );
}

/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
export const Head = () => <Seo title="Projects" />

export default ProjectPage;

export const query = graphql`
    fragment ProjectCover on File {
        childImageSharp {
            standard: resize(width: 480, quality: 76, toFormat: WEBP) { src width }
            large: resize(width: 960, quality: 76, toFormat: WEBP) { src width }
        }
    }
    query ProjectIndexQuery($language: String!) {
        robonauts: file(relativePath: {eq: "project/robonauts.jpg"}) { ...ProjectCover }
        sparks: file(relativePath: {eq: "project/sparks.jpg"}) { ...ProjectCover }
        windowCover: file(relativePath: {eq: "project/window.jpg"}) { ...ProjectCover }
        drill: file(relativePath: {eq: "project/drill.jpg"}) { ...ProjectCover }
        pulseTrace: file(relativePath: {eq: "project/pulse-trace.jpg"}) { ...ProjectCover }
        dnaSignalForm: file(relativePath: {eq: "project/gene-6527964.jpg"}) { ...ProjectCover }
        galaxyImage: file(relativePath: {eq: "project/galaxy-2357413_1920.jpg"}) { ...ProjectCover }
        cloudImage: file(relativePath: {eq: "project/cloud-computing.jpg"}) { ...ProjectCover }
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
