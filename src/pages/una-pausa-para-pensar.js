import { graphql, Link } from 'gatsby'
import React from 'react'
import styled from 'styled-components'
import Img from 'gatsby-image'
import { palette } from '../components/constants'
import { LimitedContainer } from '../components/Containers'
import Layout from '../components/Layout'
import SEO from '../components/SEO'

const MicIcon = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="2.5" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
    <line x1="12" y1="18" x2="12" y2="21.5" />
    <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" />
  </svg>
)

const CapsuleCard = ({ node }) => {
  const fm = node.frontmatter
  const fluid = node.fields?.featuredImageFile?.childImageSharp?.fluid
  const src = node.fields?.featuredImageFile?.publicURL || fm.featuredImage
  const alt = `Portada granate de la Cápsula ${fm.numero}, ${fm.title}, con un micrófono de estudio y el nombre de Uma Zuasti`

  return (
    <Card>
      <CardCoverLink to={node.fields.slug} aria-label={fm.title}>
        {fluid ? (
          <CardCover fluid={fluid} alt={alt} />
        ) : src ? (
          <CardCoverFallback src={src} alt={alt} loading="lazy" />
        ) : null}
      </CardCoverLink>
      <CardBody>
        <Pill>Cápsula {fm.numero}</Pill>
        <CardTitle>{fm.title}</CardTitle>
        {fm.question && <CardQuestion>{fm.question}</CardQuestion>}
        <CardMeta>
          Vídeo{fm.duration ? ` · ${fm.duration}` : ''} · Texto completo en
          esta página
        </CardMeta>
        <CardButtons>
          <PrimaryButton to={node.fields.slug}>Ver la cápsula</PrimaryButton>
          <SecondaryButton to={`${node.fields.slug}#texto`}>
            Leer el texto
          </SecondaryButton>
        </CardButtons>
      </CardBody>
    </Card>
  )
}

const UnaPausaParaPensar = ({ data, location }) => {
  const capsulas = data?.capsulasQ?.edges?.map(e => e.node) || []

  return (
    <Layout bgColor={palette.white} navbarColor={palette.red}>
      <SEO
        title="Una pausa para pensar"
        description="Cápsulas breves de psicología de Uma Zuasti: reflexiones de unos dos minutos para detenerse, escucharse y pensar con calma. Cada cápsula puede verse en vídeo o leerse completa."
        pathname={location?.pathname}
        type="website"
      />

      <Hero>
        <LimitedContainer>
          <MicCircle>
            <MicIcon />
          </MicCircle>
          <HeroTitle>Una pausa para pensar</HeroTitle>
          <HeroSubtitle>
            Cápsulas breves de psicología · Uma Zuasti
          </HeroSubtitle>
          <HeroIntro>
            Reflexiones de unos dos minutos sobre temas psicológicos, para{' '}
            <em>detenerse, escucharse y pensar con calma</em>. Cada cápsula
            puede verse en vídeo o leerse completa aquí, en esta página.
          </HeroIntro>
        </LimitedContainer>
      </Hero>

      <Section>
        <LimitedContainer>
          <SectionHeader>
            <SectionTitle>Las cápsulas</SectionTitle>
            <SectionNote>En orden, de la primera a la última.</SectionNote>
          </SectionHeader>

          {capsulas.map(node => (
            <CapsuleCard key={node.id} node={node} />
          ))}

          <Divider aria-hidden="true">···</Divider>
          <GrowthBox>
            <GrowthTitle>
              La sección irá creciendo cápsula a cápsula.
            </GrowthTitle>
            <GrowthText>
              Cada nueva reflexión se sumará aquí, con su número, para que
              puedas volver a ellas cuando quieras.
            </GrowthText>
          </GrowthBox>
        </LimitedContainer>
      </Section>

      <FollowSection>
        <LimitedContainer>
          <FollowTitle>Cómo seguir la sección</FollowTitle>
          <FollowText>
            Cada cápsula nueva se anunciará en Instagram y en Facebook. Y
            todas quedarán reunidas aquí, en orden, para verlas o leerlas con
            calma, sin depender del ritmo de las redes.
          </FollowText>
          <SocialLinks>
            <SocialPill
              href="https://www.instagram.com/uma_zuasti"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram · @uma_zuasti
            </SocialPill>
            <SocialPill
              href="https://www.facebook.com/umazuasti"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook · Uma Zuasti
            </SocialPill>
          </SocialLinks>
        </LimitedContainer>
      </FollowSection>
    </Layout>
  )
}

const Hero = styled.section`
  background: linear-gradient(
    180deg,
    ${palette.red} 0%,
    ${palette.darkRed} 100%
  );
  color: ${palette.white};
  padding: 72px 0 56px;
  text-align: center;
`

const MicCircle = styled.div`
  width: 84px;
  height: 84px;
  margin: 0 auto 20px;
  border: 1.5px solid rgba(250, 250, 250, 0.75);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${palette.white};
`

const HeroTitle = styled.h1`
  color: ${palette.white};
  font-size: 2.6rem;
  line-height: 1.1;
  margin: 0 auto 12px;
`

const HeroSubtitle = styled.p`
  color: ${palette.white};
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  margin: 0 auto 20px;
  opacity: 0.92;
`

const HeroIntro = styled.p`
  color: ${palette.white};
  font-size: 1.1rem;
  line-height: 1.65;
  max-width: 640px;
  margin: 0 auto;
`

const Section = styled.section`
  padding: 56px 0 8px;
`

const SectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 28px;
`

const SectionTitle = styled.h2`
  color: #111;
  font-size: 1.8rem;
  margin: 0;
  text-align: left;
`

const SectionNote = styled.p`
  color: #555;
  margin: 0;
`

const Card = styled.article`
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 28px;
  text-align: left;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`

const CardCoverLink = styled(Link)`
  display: block;
  flex: 0 0 auto;

  @media (min-width: 768px) {
    width: 240px;
  }
`

const CardCover = styled(Img)`
  display: block;
  height: 100%;
`

const CardCoverFallback = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const CardBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`

const Pill = styled.span`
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

const CardTitle = styled.h3`
  color: #111;
  font-size: 1.5rem;
  margin: 0 0 8px;
  text-align: left;
`

const CardQuestion = styled.p`
  color: ${palette.darkRed};
  font-size: 1.1rem;
  font-style: italic;
  line-height: 1.45;
  margin: 0 0 10px;
`

const CardMeta = styled.p`
  color: #555;
  font-size: 0.95rem;
  margin: 0 0 18px;
`

const CardButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: auto;
`

const PrimaryButton = styled(Link)`
  background: ${palette.red};
  color: ${palette.white};
  border-radius: 999px;
  padding: 10px 20px;
  font-weight: 700;
  text-decoration: none;

  :hover {
    background: ${palette.darkRed};
    color: ${palette.white};
    text-decoration: none;
  }
`

const SecondaryButton = styled(Link)`
  background: transparent;
  color: ${palette.red};
  border: 1.5px solid ${palette.red};
  border-radius: 999px;
  padding: 10px 20px;
  font-weight: 700;
  text-decoration: none;

  :hover {
    background: rgba(197, 49, 81, 0.08);
    color: ${palette.red};
    text-decoration: none;
  }
`

const Divider = styled.p`
  color: #999;
  font-size: 1.4rem;
  letter-spacing: 0.6em;
  text-align: center;
  margin: 12px 0;
`

const GrowthBox = styled.div`
  border: 1.5px dashed rgba(126, 32, 52, 0.45);
  background: #f6f0e6;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  margin-bottom: 48px;
`

const GrowthTitle = styled.p`
  color: #111;
  font-weight: 700;
  font-size: 1.1rem;
  margin: 0 0 8px;
`

const GrowthText = styled.p`
  color: #333;
  line-height: 1.6;
  margin: 0;
`

const FollowSection = styled.section`
  background: linear-gradient(
    180deg,
    ${palette.red} 0%,
    ${palette.darkRed} 100%
  );
  color: ${palette.white};
  padding: 56px 0 64px;
  text-align: center;
`

const FollowTitle = styled.h2`
  color: ${palette.white};
  font-size: 1.8rem;
  margin: 0 auto 14px;
`

const FollowText = styled.p`
  color: ${palette.white};
  line-height: 1.65;
  max-width: 640px;
  margin: 0 auto 26px;
`

const SocialLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
`

const SocialPill = styled.a`
  color: ${palette.white};
  border: 1.5px solid rgba(250, 250, 250, 0.8);
  border-radius: 999px;
  padding: 10px 20px;
  font-weight: 600;
  text-decoration: none;

  :hover {
    background: rgba(250, 250, 250, 0.12);
    color: ${palette.white};
    text-decoration: none;
  }
`

export const pageQuery = graphql`
  query {
    capsulasQ: allMarkdownRemark(
      sort: { order: ASC, fields: [frontmatter___numero] }
      filter: { frontmatter: { templateKey: { eq: "capsula" } } }
    ) {
      edges {
        node {
          id
          fields {
            slug
            featuredImageFile {
              childImageSharp {
                fluid(maxWidth: 600, quality: 78) {
                  ...GatsbyImageSharpFluid_withWebp
                }
              }
              publicURL
            }
          }
          frontmatter {
            numero
            title
            question
            duration
            featuredImage
          }
        }
      }
    }
  }
`

export default UnaPausaParaPensar
