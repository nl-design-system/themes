import { ComponentStory, STORY_GROUPS } from './component-stories-util';
import {
  Accordion,
  Blockquote,
  Breadcrumb,
  Button,
  Dialog as ModalDialog,
  Card as CardAsLink,
  Heading,
  Link,
  OrderedList,
  Paragraph,
  SkipLink,
  UnorderedList,
  PageHeader,
  Grid,
  LinkList,
  PageFooter,
  Avatar,
  DescriptionList,
  DateInput,
  DatePicker,
  Figure,
  Image,
  PasswordInput,
  FileInput,
  Tabs,
  Calendar,
  Page,
  Checkbox,
  Column,
  FieldSet,
  Pagination,
  Logo,
} from '@amsterdam/design-system-react';

import {
  CameraIcon,
  ClockIcon,
  FacebookIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  XIcon,
} from '@amsterdam/design-system-react-icons';

const socialPlatforms = [
  { icon: XIcon, name: 'X' },
  { icon: FacebookIcon, name: 'Facebook' },
  { icon: LinkedinIcon, name: 'Linkedin' },
  { icon: CameraIcon, name: 'Instagram' },
];

export const AMS_COMPONENT_STORIES: ComponentStory[] = [
  {
    storyId: 'react-ams-button--default',
    component: 'ams-button',
    group: STORY_GROUPS['BUTTON_DEFAULT'],
    name: 'Amsterdam Button',
    render: () => <Button>Button label</Button>,
  },
  {
    storyId: 'react-ams-heading--level-1',
    component: 'ams-heading',
    group: STORY_GROUPS['HEADINGS'],
    name: 'Amsterdam Heading',
    render: () => <Heading level={1}>The Quick Brown Fox Jumps Over The Lazy Dog</Heading>,
  },
  {
    storyId: 'react-ams-heading--level-2',
    component: 'ams-heading',
    group: STORY_GROUPS['HEADINGS'],
    name: 'Amsterdam Heading',
    render: () => <Heading level={2}>The Quick Brown Fox Jumps Over The Lazy Dog</Heading>,
  },
  {
    storyId: 'react-ams-heading--level-3',
    component: 'ams-heading',
    group: STORY_GROUPS['HEADINGS'],
    name: 'Amsterdam Heading',
    render: () => <Heading level={3}>The Quick Brown Fox Jumps Over The Lazy Dog</Heading>,
  },
  {
    storyId: 'react-ams-heading--level-4',
    component: 'ams-heading',
    group: STORY_GROUPS['HEADINGS'],
    name: 'Amsterdam Heading',
    render: () => <Heading level={4}>The Quick Brown Fox Jumps Over The Lazy Dog</Heading>,
  },
  /* level 5 and 6 are not supported in TypeScript */
  /*
  {
    storyId: 'react-ams-heading--level-5',
    component: 'ams-heading',
    group: STORY_GROUPS['HEADINGS'],
    name: 'Amsterdam Heading',
    render: () => <Heading level={5 as any}>The Quick Brown Fox Jumps Over The Lazy Dog</Heading>,
  },
  {
    storyId: 'react-ams-heading--level-6',
    component: 'ams-heading',
    group: STORY_GROUPS['HEADINGS'],
    name: 'Amsterdam Heading',
    render: () => <Heading level={6 as any}>The Quick Brown Fox Jumps Over The Lazy Dog</Heading>,
  },
  */
  {
    storyId: 'react-ams-paragraph',
    component: 'ams-paragraph',
    group: STORY_GROUPS['PARAGRAPH'],
    name: 'Amsterdam Paragraph',
    render: () => <Paragraph>The Quick Brown Fox Jumps Over The Lazy Dog</Paragraph>,
  },
  {
    storyId: 'react-ams-ordered-list',
    component: 'ams-ordered-list',
    group: STORY_GROUPS['LISTS'],
    name: 'Amsterdam Ordered List',
    render: () => (
      <OrderedList>
        <OrderedList.Item>Fase 1: voorbereiden van de werkzaamheden: 25 september tot 27 september.</OrderedList.Item>
        <OrderedList.Item>
          Fase 2: start werkzaamheden zuidelijke en half westelijke deel van de rotonde: 27 september tot 19 oktober.
        </OrderedList.Item>
        <OrderedList.Item>
          Fase 3: voortgang werkzaamheden zuidelijke en half westelijke deel van de rotonde: 20 oktober tot 11 november.
        </OrderedList.Item>
        <OrderedList.Item>
          Fase 4: start werkzaamheden van het noordelijke deel van de rotonde: 13 november tot 6 december.
        </OrderedList.Item>
        <OrderedList.Item>
          Fase 5: afronden van de werkzaamheden en verwijderen van tijdelijke maatregelen: 7 december tot 15 december.
        </OrderedList.Item>
      </OrderedList>
    ),
  },
  {
    storyId: 'react-ams-unordered-list',
    component: 'ams-unordered-list',
    group: STORY_GROUPS['LISTS'],
    name: 'Amsterdam Unordered List',
    render: () => (
      <UnorderedList>
        <UnorderedList.Item>
          Fase 1: voorbereiden van de werkzaamheden: 25 september tot 27 september.
        </UnorderedList.Item>
        <UnorderedList.Item>
          Fase 2: start werkzaamheden zuidelijke en half westelijke deel van de rotonde: 27 september tot 19 oktober.
        </UnorderedList.Item>
        <UnorderedList.Item>
          Fase 3: voortgang werkzaamheden zuidelijke en half westelijke deel van de rotonde: 20 oktober tot 11 november.
        </UnorderedList.Item>
        <UnorderedList.Item>
          Fase 4: start werkzaamheden van het noordelijke deel van de rotonde: 13 november tot 6 december.
        </UnorderedList.Item>
        <UnorderedList.Item>
          Fase 5: afronden van de werkzaamheden en verwijderen van tijdelijke maatregelen: 7 december tot 15 december.
        </UnorderedList.Item>
      </UnorderedList>
    ),
  },
  {
    storyId: 'react-ams-link',
    component: 'ams-link',
    group: STORY_GROUPS['LINK'],
    name: 'Amsterdam Link',
    render: () => <Link href="https://example.com/">Example link</Link>,
  },
  {
    storyId: 'react-ams-blockquote',
    component: 'ams-blockquote',
    // group: ...,
    name: 'Amsterdam Blockquote',
    render: () => (
      <Blockquote>
        Ik hou zo van een Amsterdamse kroeg en van het zwijgend met gedachten spelen. Alleen het sluitingsuur, voor mij
        en velen, komt steeds te laat en altijd weer te vroeg.
      </Blockquote>
    ),
  },
  {
    storyId: 'react-ams-accordion',
    component: 'ams-accordion',
    // group: ...,
    name: 'Amsterdam Accordion',
    render: () => (
      <Accordion headingLevel={2}>
        <Accordion.Section label="Verhuizing doorgeven per post">
          <Paragraph>
            We richten de rotonde bij de Bouhuijstunnel opnieuw in en maken het veiliger. We passen ook het fiets- en
            voetpad aan. De rotonde bij de Bouhuijstunnel verbindt de Korte Muiderweg, de Stationsweg en de
            Leeuwenveldseweg met elkaar.
          </Paragraph>
        </Accordion.Section>
        <Accordion.Section label="Dit grof afval halen we op">
          <Paragraph>
            De Zuidas Community Garden is 1 van de projecten van de Green Business Club Zuidas. Het doel van deze club
            is om ervoor te zorgen dat de Zuidas steeds duurzamer wordt. 70 bedrijven en organisaties werken daarvoor in
            verschillende projecten samen. De tuin aan de Domenico Scarlattilaan is elke dag open van 9.00 tot 17.00
            uur.
          </Paragraph>
        </Accordion.Section>
        <Accordion.Section label="Lees de voorwaarden">
          <Paragraph>
            Veel Amsterdammers in de bijstand zijn huiverig om te gaan werken. Ze denken dat ze dan minder geld krijgen,
            bijvoorbeeld omdat ze hun toeslagen verliezen. Voor deze mensen ontwikkelen we de ‘garantieknop’. Als mensen
            in de bijstand beginnen met werken en binnen 6 maanden hun baan verliezen, kunnen zij met de ‘garantieknop’
            meteen weer bijstand krijgen als dat nodig is. Dit zorgt ervoor dat zij minder stress hebben. Het wordt zo
            makkelijker om weer een nieuwe baan te zoeken.
          </Paragraph>
        </Accordion.Section>
      </Accordion>
    ),
  },
  {
    storyId: 'react-ams-skip-link',
    component: 'ams-skip-link',
    // group: ...,
    name: 'Amsterdam Skip Link',
    render: () => (
      <SkipLink
        href="#"
        style={{
          clip: 'initial',
          clipPath: 'initial',
          height: 'initial',
          overflow: 'initial',
          position: 'initial',
          whiteSpace: 'initial',
          width: 'initial',
        }}
      >
        Direct naar inhoud
      </SkipLink>
    ),
  },
  {
    storyId: 'react-ams-breadcrumb',
    component: 'ams-breadcrumb',
    // group: ...,
    name: 'Amsterdam Breadcrumb',
    render: () => (
      <Breadcrumb>
        <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
        <Breadcrumb.Link href="#">Afval</Breadcrumb.Link>
        <Breadcrumb.Link href="#">Bedrijfsafval</Breadcrumb.Link>
        <Breadcrumb.Link href="#">Recyclepunten voor bedrijven</Breadcrumb.Link>
      </Breadcrumb>
    ),
  },
  {
    storyId: 'react-ams-card-as-link--default',
    component: 'ams-card-as-link',
    group: STORY_GROUPS['CARD_AS_LINK'],
    name: 'Amsterdam Card as Link',
    render: () => (
      <CardAsLink
        style={{
          maxWidth: '24rem',
        }}
      >
        <CardAsLink.Heading level={2}>
          <CardAsLink.Link href="/">Parkeren + Reizen (P+R)</CardAsLink.Link>
        </CardAsLink.Heading>
        <Paragraph>U kunt met uw auto goedkoop parkeren bij een P+R-locatie aan de rand van de stad.</Paragraph>
      </CardAsLink>
    ),
  },
  {
    storyId: 'react-ams-page-header--default',
    component: 'ams-page-header',
    group: STORY_GROUPS['PAGE_HEADER'],
    name: 'Amsterdam Page Header',
    render: () => {
      const defaultStoryLinks = [
        [
          { href: '#', label: 'Kaart' },
          { href: '#', label: 'Panoramabeelden' },
          { href: '#', label: 'Tabellen' },
          { href: '#', label: 'Catalogus (Beta)' },
          { href: '#', label: 'Kaarten' },
          { href: '#', label: 'Datacatalogus' },
        ],
        [
          { href: '#', label: 'Over de organisatie' },
          { href: '#', label: 'Over het dataplatform' },
        ],
        [
          { href: '#', label: 'Help' },
          { href: '#', label: 'Contact' },
        ],
      ];
      return (
        <PageHeader
          brandName="Data Amsterdam"
          menuItems={[
            <PageHeader.MenuLink href="#" key={1} lang="en">
              English
            </PageHeader.MenuLink>,
            <PageHeader.MenuLink fixed href="#" key={2}>
              Zoeken
            </PageHeader.MenuLink>,
          ]}
        >
          <Grid paddingVertical="large">
            <PageHeader.GridCellNarrowWindowOnly span="all">
              <LinkList>
                <LinkList.Link href="#" lang="en">
                  English
                </LinkList.Link>
              </LinkList>
            </PageHeader.GridCellNarrowWindowOnly>
            <Grid.Cell span={4}>
              <Heading className="ams-mb-s" level={3}>
                Onderdelen
              </Heading>
              <LinkList>
                {defaultStoryLinks[0]?.map(({ href, label }) => (
                  <LinkList.Link href={href} key={label}>
                    {label}
                  </LinkList.Link>
                ))}
              </LinkList>
            </Grid.Cell>
            <Grid.Cell span={4}>
              <Heading className="ams-mb-s" level={3}>
                Over ons
              </Heading>
              <LinkList>
                {defaultStoryLinks[1]?.map(({ href, label }) => (
                  <LinkList.Link href={href} key={label}>
                    {label}
                  </LinkList.Link>
                ))}
              </LinkList>
            </Grid.Cell>
            <Grid.Cell span={4}>
              <Heading className="ams-mb-s" level={3}>
                Help
              </Heading>
              <LinkList>
                {defaultStoryLinks[2]?.map(({ href, label }) => (
                  <LinkList.Link href={href} key={label}>
                    {label}
                  </LinkList.Link>
                ))}
              </LinkList>
            </Grid.Cell>
          </Grid>
        </PageHeader>
      );
    },
  },
  {
    storyId: 'react-ams-page-footer--default',
    component: 'ams-page-footer',
    group: STORY_GROUPS['PAGE_FOOTER'],
    name: 'Amsterdam Page Footer',
    render: () => (
      <PageFooter>
        <>
          <PageFooter.Spotlight key={1}>
            <Grid paddingVertical="x-large">
              <Grid.Cell span={4}>
                <Heading className="ams-mb-s" color="inverse" level={2} size="level-4">
                  Meer weten
                </Heading>
                <LinkList>
                  {['Veel gestelde vragen', 'Over ons', 'Werken bij', 'Kalender', 'Uit in Amsterdam', 'Bronnen'].map(
                    (label, index) => (
                      <LinkList.Link color="inverse" href="#" key={index} size="small">
                        {label}
                      </LinkList.Link>
                    ),
                  )}
                </LinkList>
              </Grid.Cell>
              <Grid.Cell span={4} start={{ narrow: 1, medium: 5, wide: 5 }}>
                <Heading className="ams-mb-s" color="inverse" level={2} size="level-4">
                  Contact
                </Heading>
                <Paragraph className="ams-mb-m" color="inverse" size="small">
                  Hebt u een vraag en kunt u het antwoord niet vinden op deze website? Neem dan contact met ons op.
                </Paragraph>
                <LinkList>
                  <LinkList.Link color="inverse" href="mailto:redactie@amsterdam.nl" icon={MailIcon} size="small">
                    E-mail
                  </LinkList.Link>
                  <LinkList.Link color="inverse" href="tel:+3114020" icon={PhoneIcon} size="small">
                    14 020
                  </LinkList.Link>
                  <LinkList.Link color="inverse" href="#" icon={ClockIcon} size="small">
                    Contactgegevens en openingstijden
                  </LinkList.Link>
                </LinkList>
              </Grid.Cell>
              <Grid.Cell span={4} start={{ narrow: 1, medium: 1, wide: 9 }}>
                <div className="ams-mb-xl">
                  <Heading className="ams-mb-s" color="inverse" level={2} size="level-4">
                    Nieuwsbrief
                  </Heading>
                  <LinkList>
                    <LinkList.Link color="inverse" href="#" size="small">
                      Inschrijven
                    </LinkList.Link>
                  </LinkList>
                </div>
                <div>
                  <Heading className="ams-mb-s" color="inverse" level={2} size="level-4">
                    Volg ons
                  </Heading>
                  <LinkList>
                    {socialPlatforms.map(({ icon, name }) => (
                      <LinkList.Link color="inverse" href="#" icon={icon} key={name} size="small">
                        {name}
                      </LinkList.Link>
                    ))}
                  </LinkList>
                </div>
              </Grid.Cell>
            </Grid>
          </PageFooter.Spotlight>
          <Heading className="ams-visually-hidden" key={2} level={2}>
            Over deze website
          </Heading>
          <PageFooter.Menu key={3}>
            <PageFooter.MenuLink href="#">Over deze site</PageFooter.MenuLink>
            <PageFooter.MenuLink href="#">Privacy</PageFooter.MenuLink>
            <PageFooter.MenuLink href="#">Cookies</PageFooter.MenuLink>
          </PageFooter.Menu>
        </>
      </PageFooter>
    ),
  },
  {
    storyId: 'react-ams-modal-dialog--default',
    component: 'ams-modal-dialog',
    group: STORY_GROUPS['MODAL_DIALOG'],
    name: 'Amsterdam Modal Dialog',
    render: () => (
      <ModalDialog
        open={true}
        id="react-ams-modal-dialog--default"
        heading="De gegevens zijn opgeslagen"
        footer={<Button>Sluiten</Button>}
        style={{ position: 'static' }}
      >
        <Paragraph>U ontvangt een bevestiging per e-mail.</Paragraph>
      </ModalDialog>
    ),
  },
  {
    storyId: 'react-ams-avatar--default',
    component: 'ams-avatar',
    group: STORY_GROUPS['AVATAR'],
    name: 'Amsterdam Avatar',
    render: () => <Avatar label="Avatar" />,
  },
  {
    storyId: 'react-ams-description-list--default',
    component: 'ams-description-list',
    group: STORY_GROUPS['DESCRIPTION_LIST'],
    name: 'Amsterdam Description List',
    render: () => (
      <DescriptionList>
        <DescriptionList.Term key={1}>Het hoger onderwijs</DescriptionList.Term>
        <DescriptionList.Description key={2}>Het hbo en wo</DescriptionList.Description>
        <DescriptionList.Term key={3}>Het mbo en hoger onderwijs</DescriptionList.Term>
        <DescriptionList.Description key={4}>Het vervolgonderwijs</DescriptionList.Description>
        <DescriptionList.Term key={5}>Laagopgeleid</DescriptionList.Term>
        <DescriptionList.Description key={6}>Praktisch opgeleid</DescriptionList.Description>
        <DescriptionList.Term key={7}>Hoogopgeleid</DescriptionList.Term>
        <DescriptionList.Description key={8}>Theoretisch opgeleid</DescriptionList.Description>
        <DescriptionList.Term key={9}>Opleidingsniveau</DescriptionList.Term>
        <DescriptionList.Description key={10}>Onderwijsrichting</DescriptionList.Description>
      </DescriptionList>
    ),
  },
  {
    storyId: 'react-ams-date-input--default',
    component: 'ams-date-input',
    group: STORY_GROUPS['DATE_INPUT'],
    name: 'Amsterdam Date Input',
    render: () => <DateInput />,
  },
  {
    storyId: 'react-ams-figure--default',
    component: 'ams-figure',
    group: STORY_GROUPS['FIGURE'],
    name: 'Amsterdam Figure',
    render: () => (
      <Figure>
        <Image alt="Utrecht stadskantoor" height={830} src="images/stadskantoor.jpg" width={1040} />
        <Figure.Caption>Utrecht stadskantoor</Figure.Caption>
      </Figure>
    ),
  },
  {
    storyId: 'react-ams-password-input--default',
    component: 'ams-password-input',
    group: STORY_GROUPS['PASSWORD_INPUT'],
    name: 'Amsterdam Password Input',
    render: () => <PasswordInput />,
  },
  {
    storyId: 'react-ams-file-input--default',
    component: 'ams-file-input',
    group: STORY_GROUPS['FILE_INPUT'],
    name: 'Amsterdam File Input',
    render: () => <FileInput />,
  },
  {
    storyId: 'react-ams-tabs--default',
    component: 'ams-tabs',
    group: STORY_GROUPS['TABS'],
    name: 'Amsterdam Tabs',
    render: () => (
      <Tabs>
        <Tabs.List key="list">
          <Tabs.Button aria-controls="west">West</Tabs.Button>
          <Tabs.Button aria-controls="centrum">Centrum</Tabs.Button>
          <Tabs.Button aria-controls="oost">Oost</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="west" key="west">
          <Paragraph>
            Bos en Lommerplein 250
            <br />
            1055 EK Amsterdam
          </Paragraph>
        </Tabs.Panel>
        <Tabs.Panel id="centrum" key="centrum">
          <Paragraph>
            Amstel 1
            <br />
            1011 PN Amsterdam
          </Paragraph>
        </Tabs.Panel>
        <Tabs.Panel id="oost" key="oost">
          <Paragraph>
            Oranje-Vrijstaatplein 2<br />
            1093 NG Amsterdam
          </Paragraph>
        </Tabs.Panel>
      </Tabs>
    ),
  },
  {
    storyId: 'react-ams-page-body--default',
    component: 'ams-body',
    group: STORY_GROUPS['PAGE_BODY'],
    name: 'Amsterdam Page Body',
    render: () => <div className="ams-body">The Quick Brown Fox Jumps Over The Lazy Dog</div>,
    detectTokens: {
      anyOf: ['ams.body.background-color'],
    },
  },
  {
    storyId: 'react-ams-grid--default',
    component: 'ams-grid',
    group: STORY_GROUPS['GRID'],
    name: 'Amsterdam Grid',
    render: () => (
      <Grid>
        <Grid.Cell span={4}>
          <Paragraph>The Quick Brown Fox Jumps Over The Lazy Dog</Paragraph>
        </Grid.Cell>
        <Grid.Cell span={4}>
          <Paragraph>The Quick Brown Fox Jumps Over The Lazy Dog</Paragraph>
        </Grid.Cell>
        <Grid.Cell span={4}>
          <Paragraph>The Quick Brown Fox Jumps Over The Lazy Dog</Paragraph>
        </Grid.Cell>
      </Grid>
    ),
    detectTokens: {
      anyOf: [
        'ams.grid.cell.background-color',
        'ams.grid.cell.container-name',
        'ams.grid.cell.container-type',
        'ams.grid.cell.padding-block',
        'ams.grid.cell.padding-inline',
        'ams.grid.column-count',
        'ams.grid.column-gap',
        'ams.grid.medium.column-count',
        'ams.grid.medium.padding-inline',
        'ams.grid.padding-block.2xl',
        'ams.grid.padding-block.l',
        'ams.grid.padding-block.xl',
        'ams.grid.padding-inline',
        'ams.grid.row-gap.2xl',
        'ams.grid.row-gap.l',
        'ams.grid.row-gap.xl',
        'ams.grid.vi-medium.column-count',
        'ams.grid.vi-medium.padding-inline',
        'ams.grid.vi-wide.column-count',
        'ams.grid.vi-wide.padding-inline',
        'ams.grid.wide.column-count',
        'ams.grid.wide.padding-inline',
      ],
    },
  },
  {
    storyId: 'react-ams-calendar--default',
    component: 'ams-calendar',
    group: STORY_GROUPS['CALENDAR'],
    name: 'Amsterdam Calendar',
    render: () => <Calendar defaultMonth={new Date(2026, 0, 1)} linkTemplate={() => '#'} />,
    detectTokens: {
      anyOf: [
        'ams.calendar.day.current.font-weight',
        'ams.calendar.day.link.color',
        'ams.calendar.day.link.hover.color',
        'ams.calendar.day.link.hover.text-decoration-line',
        'ams.calendar.day.link.text-decoration-line',
        'ams.calendar.day.link.text-decoration-thickness',
        'ams.calendar.day.link.text-underline-offset',
        'ams.calendar.day.outline-offset',
        'ams.calendar.font-family',
        'ams.calendar.font-size',
        'ams.calendar.font-weight',
        'ams.calendar.gap',
        'ams.calendar.inline-size',
        'ams.calendar.line-height',
      ],
    },
  },
  {
    storyId: 'react-ams-page--default',
    component: 'ams-page',
    group: STORY_GROUPS['PAGE_LAYOUT'],
    name: 'Amsterdam Page',
    render: () => (
      <Page>
        <PageHeader brandName="Header area" />
        <main>Content area</main>
        <PageFooter>Footer area</PageFooter>
      </Page>
    ),
    detectTokens: {
      anyOf: [
        'ams.page.background-color',
        'ams.page.container-name',
        'ams.page.container-type',
        'ams.page.max-inline-size',
        'ams.page.with-menu.area-skip-link.margin-inline-end',
        'ams.page.with-menu.max-inline-size',
      ],
    },
  },
  {
    storyId: 'react-ams-checkbox-group--default',
    component: 'ams-field-set',
    group: STORY_GROUPS['CHECKBOX_GROUP'],
    name: 'Amsterdam Checkbox Group',
    render: () => (
      <FieldSet
        aria-describedby="ams-checkbox-group-regression-description"
        legend="Hoe wilt u dat wij contact met u opnemen?"
        role="group"
      >
        <Paragraph id="ams-checkbox-group-regression-description" size="small">
          Wij nemen alleen contact met u op via de manieren die u kiest.
        </Paragraph>
        <Column gap="x-small">
          <Checkbox name="contact" value="telefoon" defaultChecked>
            Telefoon
          </Checkbox>
          <Checkbox name="contact" value="e-mail">
            E-mail
          </Checkbox>
          <Checkbox name="contact" value="brief">
            Brief
          </Checkbox>
        </Column>
      </FieldSet>
    ),
    detectTokens: {
      anyOf: [
        'ams.field-set.child.margin-block-end',
        'ams.field-set.legend.color',
        'ams.field-set.legend.font-family',
        'ams.field-set.legend.font-size',
        'ams.field-set.legend.font-weight',
        'ams.field-set.legend.line-height',
        'ams.field-set.legend.margin-block-end',
      ],
    },
  },
  {
    storyId: 'react-ams-pagination--default',
    component: 'ams-pagination',
    group: STORY_GROUPS['PAGE_NUMBER_NAVIGATION'],
    name: 'Amsterdam Page Number Navigation',
    render: () => (
      <Pagination
        accessibleName="Paginering zoekresultaten"
        linkTemplate={(page) => `?pagina=${page}`}
        page={3}
        totalPages={12}
      />
    ),
    detectTokens: {
      anyOf: [
        'ams.pagination.ellipsis.color',
        'ams.pagination.ellipsis.padding-block',
        'ams.pagination.ellipsis.padding-inline',
        'ams.pagination.font-family',
        'ams.pagination.font-size',
        'ams.pagination.font-weight',
        'ams.pagination.gap',
        'ams.pagination.line-height',
        'ams.pagination.link.active.background-color',
        'ams.pagination.link.active.color',
        'ams.pagination.link.background-color',
        'ams.pagination.link.color',
        'ams.pagination.link.current.background-color',
        'ams.pagination.link.current.color',
        'ams.pagination.link.current.font-weight',
        'ams.pagination.link.current.hover.background-color',
        'ams.pagination.link.current.hover.color',
        'ams.pagination.link.font-weight',
        'ams.pagination.link.gap',
        'ams.pagination.link.hover.background-color',
        'ams.pagination.link.hover.color',
        'ams.pagination.link.hover.text-decoration-line',
        'ams.pagination.link.min-block-size',
        'ams.pagination.link.min-inline-size',
        'ams.pagination.link.outline-offset',
        'ams.pagination.link.padding-block',
        'ams.pagination.link.padding-inline',
        'ams.pagination.link.text-decoration-line',
        'ams.pagination.link.text-decoration-thickness',
        'ams.pagination.link.text-underline-offset',
        'ams.pagination.list.gap',
        'ams.pagination.relative-link.active.background-color',
        'ams.pagination.relative-link.active.color',
        'ams.pagination.relative-link.background-color',
        'ams.pagination.relative-link.color',
        'ams.pagination.relative-link.font-weight',
        'ams.pagination.relative-link.gap',
        'ams.pagination.relative-link.hover.background-color',
        'ams.pagination.relative-link.hover.color',
        'ams.pagination.relative-link.hover.text-decoration-line',
        'ams.pagination.relative-link.outline-offset',
        'ams.pagination.relative-link.padding-block',
        'ams.pagination.relative-link.padding-inline',
        'ams.pagination.relative-link.text-decoration-line',
        'ams.pagination.relative-link.text-decoration-thickness',
        'ams.pagination.relative-link.text-underline-offset',
      ],
    },
  },
  {
    storyId: 'react-ams-rich-text-content--default',
    component: 'ams-prose',
    group: STORY_GROUPS['RICH_TEXT_CONTENT'],
    name: 'Amsterdam Rich Text Content',
    render: () => (
      <div className="ams-prose">
        <Heading level={1}>Parkeervergunning aanvragen</Heading>
        <Paragraph>
          Woont u in een gebied waar u betaalt voor parkeren? Dan kunt u een parkeervergunning aanvragen.
        </Paragraph>
        <Heading level={2}>Wat heeft u nodig?</Heading>
        <UnorderedList>
          <UnorderedList.Item>Uw DigiD</UnorderedList.Item>
          <UnorderedList.Item>Het kenteken van uw auto</UnorderedList.Item>
          <UnorderedList.Item>Uw rekeningnummer</UnorderedList.Item>
        </UnorderedList>
        <Paragraph>U krijgt binnen 2 weken bericht van ons.</Paragraph>
      </div>
    ),
    detectTokens: {
      anyOf: ['ams.space.l', 'ams.space.m', 'ams.space.s', 'ams.space.xl', 'ams.space.xs'],
    },
  },
  {
    storyId: 'react-ams-logo--default',
    component: 'ams-logo',
    group: STORY_GROUPS['LOGO'],
    name: 'Amsterdam Logo',
    render: () => <Logo brand="amsterdam" />,
    detectTokens: {
      anyOf: [
        'ams.logo.block-size',
        'ams.logo.emblem.color',
        'ams.logo.min-block-size',
        'ams.logo.subsite.color',
        'ams.logo.title.color',
      ],
    },
  },
  {
    storyId: 'react-ams-date-picker--default',
    component: 'ams-date-picker',
    group: STORY_GROUPS['DATE_PICKER'],
    name: 'Amsterdam Date Picker',
    render: () => <DatePicker defaultMonth={new Date(2026, 0, 1)} onChange={() => {}} value={new Date(2026, 0, 15)} />,
    detectTokens: {
      anyOf: [
        'ams.date-picker.day.color',
        'ams.date-picker.day.current.font-weight',
        'ams.date-picker.day.cursor',
        'ams.date-picker.day.disabled.color',
        'ams.date-picker.day.disabled.cursor',
        'ams.date-picker.day.disabled.text-decoration-line',
        'ams.date-picker.day.hover.background-color',
        'ams.date-picker.day.hover.color',
        'ams.date-picker.day.outline-offset',
        'ams.date-picker.day.selected.background-color',
        'ams.date-picker.day.selected.color',
        'ams.date-picker.day.selected.hover.background-color',
        'ams.date-picker.font-family',
        'ams.date-picker.font-size',
        'ams.date-picker.font-weight',
        'ams.date-picker.gap',
        'ams.date-picker.inline-size',
        'ams.date-picker.line-height',
      ],
    },
  },
];
