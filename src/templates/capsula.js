import { graphql, Link } from 'gatsby'
import PropTypes from 'prop-types'
import React from 'react'
import styled from 'styled-components'
import Img from 'gatsby-image'
import { palette } from '../components/constants'
import { BlogLimitedContainer } from '../components/Containers'
import Content, { HTMLContent } from '../components/Content'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
import SubscriptionForm from '../components/SubscriptionForm'
import Separator from '../components/Separator'

// Convert a YouTube / Vimeo page URL into its embed URL. Returns null when
// the URL is not a recognised video page.
export const toEmbedUrl = url => {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()
  const yt = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/
  )
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`
  const vimeo = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`
  return null
}

export const CapsulaTemplate = ({
  content,
  contentComponent,
  numero,
  title,
  question,
  duration,
  featuredImageFluid,
  featuredImageSrc,
  videoUrl,
  videoFile,
}) => {
  const PostContent = contentComponent || Content
  const embedUrl = toEmbedUrl(videoUrl)
  const imageAlt = `Portada de la Cápsula ${numero}, ${title}, con un micrófono de estudio y el nombre de Uma Zuasti`

  return (
    <section className="content">
      <Header>
        <BackLink to="/una-pausa-para-pensar">
          ← Una pausa para pensar
        </BackLink>
        {numero ? <Pill>Cápsula {numero}</Pill> : null}
        <Title>{title}</Title>
        {question && <Question>{question}</Question>}
        <MetaLine>
          Vídeo{duration ? ` · ${duration}` : ''} · Texto completo en esta
          página
        </MetaLine>
      </Header>

      <VideoWrap id="video">
        {embedUrl ? (
          <VideoFrame
            src={embedUrl}
            title={`Vídeo de la Cápsula ${numero}: ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : videoFile ? (
          <VideoPlayer
            controls
            preload="metadata"
            poster={featuredImageSrc || undefined}
            src={videoFile}
          />
        ) : featuredImageFluid ? (
          <Cover fluid={featuredImageFluid} alt={imageAlt} />
        ) : featuredImageSrc ? (
          <CoverFallback src={featuredImageSrc} alt={imageAlt} />
        ) : null}
      </VideoWrap>

      <CapsulaBody id="texto">
        <PostContent content={content} />
      </CapsulaBody>
    </section>
  )
}

CapsulaTemplate.propTypes = {
  content: PropTypes.node.isRequired,
  contentComponent: PropTypes.func,
  numero: PropTypes.number,
  title: PropTypes.string,
  question: PropTypes.string,
  duration: PropTypes.string,
  featuredImageFluid: PropTypes.object,
  featuredImageSrc: PropTypes.string,
  videoUrl: PropTypes.string,
  videoFile: PropTypes.string,
}

const BordersContainer = styled.div`
  border-top: 10px solid ${palette.red};
  border-bottom: 10px solid ${palette.red};
`

const CapsulaContainer = styled(BlogLimitedContainer)`
  padding-top: 40px;
  padding-bottom: 40px;
  text-align: left;
`

const Header = styled.header`
  margin-bottom: 18px;
`

const BackLink = styled(Link)`
  display: inline-block;
  color: ${palette.red};
  font-size: 0.95rem;
  text-decoration: none;
  margin-bottom: 16px;

  :hover {
    text-decoration: underline;
  }
`

const Pill = styled.span`
  display: block;
  width: fit-content;
  background: ${palette.red};
  color: ${palette.white};
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 12px;
`

const Title = styled.h1`
  color: #111;
  font-size: 2rem;
  line-height: 1.15;
  margin: 0 0 10px;
`

const Question = styled.p`
  color: ${palette.darkRed};
  font-size: 1.2rem;
  font-style: italic;
  line-height: 1.4;
  margin: 0 0 10px;
`

const MetaLine = styled.p`
  margin: 0;
  color: #444;
  font-size: 0.95rem;
`

const VideoWrap = styled.div`
  margin-top: 16px;
  margin-bottom: 6px;
  border-radius: 12px;
  overflow: hidden;
  background: ${palette.darkRed};
`

const VideoFrame = styled.iframe`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
`

const VideoPlayer = styled.video`
  display: block;
  width: 100%;
  max-height: 70vh;
  background: #000;
`

const Cover = styled(Img)`
  display: block;
`

const CoverFallback = styled.img`
  display: block;
  width: 100%;
  height: auto;
`

const CapsulaBody = styled.div`
  margin-top: 20px;

  p,
  li {
    color: #222;
    line-height: 1.75;
    font-size: 1.05rem;
  }

  h2,
  h3 {
    color: #111;
    margin-top: 2rem;
  }

  a {
    color: ${palette.red};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`

const SectionTitle = styled.h2`
  color: #111;
  font-size: 1.25rem;
  margin: 0 0 14px;
`

const CapsuleList = styled.ul`
  && {
    list-style: disc;
    list-style-position: outside;
  }
  margin: 0;
  padding-left: 18px;

  li + li {
    margin-top: 8px;
  }
`

const Capsula = ({ data, location }) => {
  const { markdownRemark: capsula } = data
  const others =
    data?.capsulas?.edges
      ?.map(e => e.node)
      .filter(c => c.id !== capsula.id) || []

  return (
    <Layout bgColor={palette.white} navbarColor={palette.red}>
      <SEO
        type="article"
        title={`${capsula.frontmatter.title} · Una pausa para pensar`}
        description={capsula.frontmatter.description || capsula.excerpt}
        pathname={location?.pathname}
        image={
          capsula.fields?.featuredImageFile?.childImageSharp?.fluid?.src ||
          capsula.fields?.featuredImageFile?.publicURL ||
          capsula.frontmatter.featuredImage
        }
        publishedTime={capsula.frontmatter.dateISO}
      />
      <BordersContainer>
        <CapsulaContainer>
          <CapsulaTemplate
            content={capsula.html}
            contentComponent={HTMLContent}
            numero={capsula.frontmatter.numero}
            title={capsula.frontmatter.title}
            question={capsula.frontmatter.question}
            duration={capsula.frontmatter.duration}
            featuredImageFluid={
              capsula.fields?.featuredImageFile?.childImageSharp?.fluid
            }
            featuredImageSrc={
              capsula.fields?.featuredImageFile?.publicURL ||
              capsula.frontmatter.featuredImage
            }
            videoUrl={capsula.frontmatter.videoUrl}
            videoFile={capsula.frontmatter.videoFile}
          />
          {others.length ? (
            <>
              <Separator height="28px" />
              <SectionTitle>Más cápsulas</SectionTitle>
              <CapsuleList>
                {others.map(c => (
                  <li key={c.id}>
                    <Link to={c.fields.slug}>
                      Cápsula {c.frontmatter.numero}: {c.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </CapsuleList>
            </>
          ) : null}
          <Separator height="36px" />
          <SubscriptionForm />
        </CapsulaContainer>
      </BordersContainer>
    </Layout>
  )
}

Capsula.propTypes = {
  data: PropTypes.shape({
    markdownRemark: PropTypes.object,
  }),
}

export default Capsula

export const pageQuery = graphql`
  query CapsulaByID($id: String!) {
    markdownRemark(id: { eq: $id }) {
      id
      excerpt(pruneLength: 160)
      fields {
        slug
        featuredImageFile {
          childImageSharp {
            fluid(maxWidth: 1200, quality: 78) {
              ...GatsbyImageSharpFluid_withWebp
            }
          }
          publicURL
        }
      }
      html
      frontmatter {
        dateISO: date(formatString: "YYYY-MM-DD")
        numero
        title
        question
        duration
        description
        featuredImage
        videoUrl
        videoFile
      }
    }
    capsulas: allMarkdownRemark(
      sort: { order: ASC, fields: [frontmatter___numero] }
      filter: { frontmatter: { templateKey: { eq: "capsula" } } }
      limit: 100
    ) {
      edges {
        node {
          id
          fields {
            slug
          }
          frontmatter {
            numero
            title
          }
        }
      }
    }
  }
`
