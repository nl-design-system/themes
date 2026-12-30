/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  Breadcrumb,
  Card,
  Grid,
  Heading,
  Image,
  Link,
  LinkList,
  Metadata,
  Paragraph,
  // Spotlight,
  StandaloneLink,
} from '@amsterdam/design-system-react';

// import { exampleImageSource } from '#storybook/_common/exampleContent';

// import { commonMeta, pageParameters } from '../common/commonMeta';
import { ArticlePage as ArticlePageComponent } from './index';

const exampleImageSource = () => '';
// const meta = {
//   ...commonMeta,
//   title: 'Pages/Article Page',
//   parameters: pageParameters(
//     'Presents a single news item or similar article in a clear reading order, ' +
//       'from its headline and lead to the related reading that follows.',
//   ),
//   // TODO: args
//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   render: (args) => (

//   ),
// } satisfies Meta;

// export default meta;

const _meta = { component: ArticlePageComponent } satisfies Meta<typeof ArticlePageComponent>;

type Story = StoryObj<typeof _meta>;

export const ArticlePage: Story = {
  name: 'Article Page',
  args: {
    children: (
      <>
        <ArticlePageComponent.Breadcrumb>
          <Breadcrumb>
            <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
            <Breadcrumb.Link href="#">Nieuws</Breadcrumb.Link>
          </Breadcrumb>
        </ArticlePageComponent.Breadcrumb>

        <ArticlePageComponent.Main id="inhoud">
          <ArticlePageComponent.Header>
            <Heading level={1}>Met korting van A naar B op de deelscooter of -bakfiets</Heading>
            <Metadata>
              <time dateTime="2025-07-29">29 juli 2025</time>
            </Metadata>
            <Paragraph size="large">
              Woont of werkt u in Demodam? Dan maakt u tot en met oktober met korting gebruik van deelscooters en
              -bakfietsen. Zo kunt u de auto laten staan en de werkzaamheden in en rond de stad vermijden.
            </Paragraph>
          </ArticlePageComponent.Header>

          <ArticlePageComponent.Body>
            <Paragraph>
              U kunt gebruikmaken van de kortingsacties via Demodam Bereikbaar. De actie geldt voor Demodammers en
              forenzen van en naar Demodam, en is te activeren tot 6 oktober. U kunt de korting gebruiken tot en met
              31 oktober.
            </Paragraph>
            <Heading level={2}>Meer deelvervoer</Heading>
            <Paragraph>
              Het gebruik van deelvervoer groeit snel. Deelscooters en deelbakfietsen zijn een erg gewild
              vervoersalternatief. Vanwege de grote vraag en het vele gebruik is besloten om per juli dit jaar het
              aantal deelscooters in de stad te verhogen. Van 1.200 naar 1.500 stuks, met extra aanbod in de stadsdelen
              Nieuw-West, Noord en Zuidoost. Op de{' '}
              <Link href="https://kaart.amsterdam.nl/deelvervoer?pk_vid=6b30897b3a8b78d71753106853e193da#52.3102/4.7243/52.4050/5.0539/brt/14329,14331/">
                Kaart deelvervoer Demodam
              </Link>{' '}
              ziet u waar bij u in de buurt deelvervoer wordt aangeboden.
            </Paragraph>
            <Heading level={2}>Evenementen in de stad</Heading>
            <Paragraph>
              Deelvervoer is ook handig tijdens evenementen. Geen gedoe waar de auto te parkeren of wachten in de rij.
              Zo werden er op 21 juni, de dag van het festival Op de Ring, bijna 12.000 ritten gemaakt met de
              deelscooter en deelbakfiets. Dat is meer dan ooit gemaakt op 1 dag. Deze zomer staan er nog een paar grote
              evenementen op de agenda, waaronder Sail 2025. Ook hier kunt u met deelvervoer naartoe komen.
            </Paragraph>
            <Heading level={2}>Verkeershinder ontwijken</Heading>
            <Paragraph>
              Daarnaast kunt u met deelscooters en -bakfietsen verkeershinder omzeilen. Deze zomer vinden er veel
              werkzaamheden plaats in en rond de stad, waaronder op grote delen van de ring A10 door Rijkswaterstaat.
              Door de auto te laten staan en met korting anders te reizen, heeft u hopelijk minder last van de hinder.
            </Paragraph>
            <Heading level={2}>Meer weten</Heading>
            <Paragraph>
              Gebruikmaken van de kortingsacties? Kijk dan op{' '}
              <Link href="https://www.amsterdambereikbaar.nl/en/2025/kortingsacties">Demodam Bereikbaar</Link>. Wilt u
              meer weten over deelvervoer in de stad? Ga dan naar{' '}
              <Link href="https://www.amsterdam.nl/deelvervoer/">Deelvervoer</Link>.
            </Paragraph>
            <Heading level={2}>Lees ook</Heading>
            <LinkList>
              <LinkList.Link href="https://www.amsterdam.nl/nieuws/nieuwsoverzicht/e-bike-uitproberen/">
                Sociale huurders op Strandeiland en Centrumeiland kunnen gratis e-bike uitproberen
              </LinkList.Link>
              <LinkList.Link href="https://www.amsterdam.nl/nieuws/nieuwsoverzicht/amstelveenseweg-dicht/">
                Amstelveenseweg ruim 5 weken dicht voor gemotoriseerd verkeer
              </LinkList.Link>
              <LinkList.Link href="https://www.amsterdam.nl/nieuws/nieuwsoverzicht/groot-onderhoud-a4/">
                Groot onderhoud A4 vanaf 11 juli: houd rekening met flinke vertraging
              </LinkList.Link>
            </LinkList>
          </ArticlePageComponent.Body>
        </ArticlePageComponent.Main>

        <ArticlePageComponent.Spotlight>
          <Heading color="inverse" id="blijf-op-de-hoogte" level={2} size="level-3">
            Blijf op de hoogte!
          </Heading>
          <Paragraph color="inverse">
            Schrijf u nu in voor de Nieuwsbrief Demodam en ontvang wekelijks nieuws, tips en mooie verhalen over de
            stad en uw stadsdeel.
          </Paragraph>
          <StandaloneLink color="inverse" href="#">
            Ik wil de nieuwsbrief
          </StandaloneLink>
        </ArticlePageComponent.Spotlight>

        <ArticlePageComponent.More>
          <ArticlePageComponent.MoreHeading className="ams-mb-m" id="meer-nieuws" level={2} size="level-1">
            Meer nieuws
          </ArticlePageComponent.MoreHeading>

          <ArticlePageComponent.MoreCard>
            <Card>
              {/* Screen readers skip a Card’s image, so only use a decorative one with an empty alt. */}
              <Card.Image alt="" src={exampleImageSource(640, 360, 1)} />
              <Card.HeadingGroup>
                <Card.Heading level={3}>
                  <Card.Link href="#">Waarom we op zoek zijn naar vleermuizen</Card.Link>
                </Card.Heading>
                <Metadata size="small">Nieuws</Metadata>
              </Card.HeadingGroup>
              <Paragraph>
                U kunt &apos;s avonds ecologen in oranje hesjes tegenkomen. Zij zijn op zoek naar vleermuizen. Dat heeft
                te maken met het verduurzamen van woningen.
              </Paragraph>
            </Card>
          </ArticlePageComponent.MoreCard>

          <ArticlePageComponent.MoreCard>
            <Card>
              <Card.Image alt="" src={exampleImageSource(640, 360, 2)} />
              <Card.HeadingGroup>
                <Card.Heading level={3}>
                  <Card.Link href="#">Meer aandacht voor voetgangers, een jaar lang</Card.Link>
                </Card.Heading>
                <Metadata size="small">Nieuws</Metadata>
              </Card.HeadingGroup>
              <Paragraph>
                We gaan de veiligheid voor voetgangers verbeteren, meer ruimte maken, en lopen en wandelen stimuleren.
              </Paragraph>
            </Card>
          </ArticlePageComponent.MoreCard>
          <ArticlePageComponent.MoreCard>
            <Card>
              <Card.Image alt="" src={exampleImageSource(640, 360, 3)} />
              <Card.HeadingGroup>
                <Card.Heading level={3}>
                  <Card.Link href="#">Nieuwe manieren om afval op te halen</Card.Link>
                </Card.Heading>
                <Metadata size="small">Nieuws</Metadata>
              </Card.HeadingGroup>
              <Paragraph>
                Afvalboten, bakfietsen en ondergrondse containers. We experimenteren met nieuwe manieren om afval op te
                halen in het centrum.
              </Paragraph>
            </Card>
          </ArticlePageComponent.MoreCard>
        </ArticlePageComponent.More>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Een stukje documentatie hierover.',
      },
    },
  },
};
