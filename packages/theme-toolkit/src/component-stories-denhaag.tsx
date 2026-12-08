import { ComponentStory, STORY_GROUPS } from './component-stories-util';
// import { Button, ProcessSteps, Avatar, Alert, BadgeCounter, Divider } from '@gemeente-denhaag/components-react';
import { ArchiveIcon, CheckCircleIcon, GridIcon, InboxIcon, UserIcon } from '@gemeente-denhaag/icons';
import { SideNavigation } from '@gemeente-denhaag/side-navigation';
import '@gemeente-denhaag/side-navigation/index.css';
import { CaseCard } from '@gemeente-denhaag/card';
import { ActionSingle } from '@gemeente-denhaag/action';
import { File } from '@gemeente-denhaag/file';
import { DescriptionList } from '@gemeente-denhaag/descriptionlist';
import { LanguageSwitcherLogic } from '@gemeente-denhaag/language-switcher';
import '@gemeente-denhaag/language-switcher/index.css';
import '@gemeente-denhaag/link/index.css';
import { Pagination } from '@gemeente-denhaag/pagination';
import '@gemeente-denhaag/pagination/index.css';
import { ContactTimeline } from '@gemeente-denhaag/contact-timeline';
import type { ContactTimelineProps } from '@gemeente-denhaag/contact-timeline';
import '@gemeente-denhaag/contact-timeline/index.css';
import { Status } from '@gemeente-denhaag/process-steps';
import type { StatusProps } from '@gemeente-denhaag/process-steps';
import { StatusBadge, UnorderedList, UnorderedListItem } from '@utrecht/component-library-react/dist/css-module';
import { RichText } from '@gemeente-denhaag/rich-text';
import '@gemeente-denhaag/rich-text/index.css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';

export const DENHAAG_PROGRESS_LIST_STEPS: StatusProps['steps'] = [
  {
    id: 'deelname',
    marker: 1,
    status: 'checked',
    steps: [
      {
        id: '04aabddd-5234-44d1-a6aa-753c5bd6f7c5',
        status: 'checked',
        title: 'Aanmelding ontvangen',
      },
    ],
    title: 'Deelname aan geluidsonderzoek',
  },
  {
    id: 'onderzoek',
    marker: 2,
    status: 'current',
    steps: [
      {
        id: '09c4568b-828c-4656-aae2-c14ba6d51a2d',
        status: 'checked',
        title: 'Afspraak meten geluidsoverlast gemaakt',
      },
      {
        id: 'd73a140a-64c4-4414-b003-5bc4f6d3ee8c',
        title: 'Geluidsoverlast gemeten',
      },
      {
        id: 'f8444469-0b19-43fe-bb97-4e50764119c1',
        title: 'Onderzoek resultaten verwerkt',
      },
    ],
    title: 'Onderzoek naar geluidsoverlast',
  },
  {
    id: 'uitvoeren',
    marker: 3,
    title: 'Uitvoeren van maatregelen',
  },
  {
    id: 'klaar',
    marker: 4,
    title: 'Maatregelen zijn uitgevoerd',
  },
];

export const DENHAAG_CONTACT_TIMELINE_PROPS: ContactTimelineProps = {
  collapsible: true,
  expandedItems: ['parkeervergunning-vraag'],
  labels: { today: 'Vandaag', yesterday: 'Gisteren' },
  locale: 'nl-NL',
  items: [
    {
      id: 'parkeervergunning-besluit',
      title: 'Besluit parkeervergunning verstuurd',
      channel: 'E-mail',
      isoDate: '2026-03-12T09:30:00+01:00',
      sender: 'Team Parkeren',
      description: 'Uw parkeervergunning is toegekend. De vergunning gaat in op 1 april 2026.',
    },
    {
      id: 'parkeervergunning-vraag',
      title: 'Vraag over uw aanvraag',
      channel: 'Telefoon',
      isoDate: '2026-03-04T14:15:00+01:00',
      sender: 'Klantcontactcentrum',
      description: 'U belde met een vraag over de wachttijd voor een parkeervergunning in uw gebied.',
    },
    {
      id: 'parkeervergunning-aanvraag',
      title: 'Aanvraag parkeervergunning ontvangen',
      channel: 'Website',
      isoDate: '2026-02-26T10:00:00+01:00',
    },
  ],
};

export const DENHAAG_COMPONENT_STORIES: ComponentStory[] = [
  {
    storyId: 'react-denhaag-status--default',
    component: 'denhaag-steps',
    group: STORY_GROUPS['STEPS'],
    name: 'Den Haag Status',
    render: () => <Status steps={DENHAAG_PROGRESS_LIST_STEPS}></Status>,
  },
  {
    storyId: 'react-denhaag-side-navigation--default',
    component: 'denhaag-side-navigation',
    group: STORY_GROUPS['SIDE_NAVIGATION'],
    name: 'Den Haag Side Navigation',
    render: () => (
      <SideNavigation
        items={[
          [
            {
              href: '#',
              label: 'Overzicht',
              icon: <GridIcon />,
              current: true,
            },
          ],
          [
            {
              href: '#',
              label: 'Mijn taken',
              icon: <CheckCircleIcon />,
            },
            {
              href: '#',
              label: 'Mijn berichten',
              icon: <InboxIcon />,
              counter: 2,
            },
            {
              href: '#',
              label: 'Mijn zaken',
              icon: <ArchiveIcon />,
            },
          ],
          [
            {
              href: '#',
              label: 'Mijn gegevens',
              icon: <UserIcon />,
            },
          ],
        ]}
      />
    ),
  },
  {
    storyId: 'react-denhaag-case-card--default',
    component: 'denhaag-case-card',
    group: STORY_GROUPS['CASE_CARD'],
    name: 'Den Haag Case Card',
    render: () => <CaseCard title={'Aanvraag subsidie geluidsisolatie'} context={'17 oktober 2022'} href={'#'} />,
  },
  {
    storyId: 'react-denhaag-task-navigation--default',
    component: 'denhaag-task-navigation',
    group: STORY_GROUPS['TASK_NAVIGATION'],
    name: 'Den Haag Task Navigation',
    render: () => (
      <ActionSingle link="#" details={<StatusBadge status="warning">Actie nodig</StatusBadge>}>
        Wij hebben documenten van u nodig
      </ActionSingle>
    ),
  },
  {
    storyId: 'react-denhaag-file--default',
    component: 'denhaag-file',
    group: STORY_GROUPS['FILE'],
    name: 'Den Haag File',
    render: () => <File name="Afbeelding.png" href="#" size="123 KB" />,
  },
  {
    storyId: 'react-denhaag-data-summary--default',
    component: 'denhaag-description-list',
    group: STORY_GROUPS['DATA_SUMMARY'],
    name: 'Den Haag Data Summary',
    render: () => (
      <DescriptionList
        items={[
          { title: 'Naam', detail: 'Jeroen van Drouwen' },
          { title: 'Geboortedatum', detail: '12 januari 1985' },
          { title: 'Adres', detail: 'Spui 70, 2511 BT Den Haag' },
        ]}
      />
    ),
    detectTokens: {
      anyOf: [
        'denhaag.description-list.border-color',
        'denhaag.description-list.color',
        'denhaag.description-list.font-family',
        'denhaag.description-list.font-size',
        'denhaag.description-list.font-weight',
        'denhaag.description-list.line-height',
        'denhaag.description-list.margin-block-end',
        'denhaag.description-list.margin-block-start',
        'denhaag.description-list.padding-inline-end',
        'denhaag.description-list.padding-inline-start',
        'denhaag.description-list.caption.color',
        'denhaag.description-list.caption.font-family',
        'denhaag.description-list.caption.font-size',
        'denhaag.description-list.caption.font-weight',
        'denhaag.description-list.caption.line-height',
        'denhaag.description-list.caption.margin-block-end',
        'denhaag.description-list.detail.padding-block-end',
        'denhaag.description-list.detail.padding-block-start',
        'denhaag.description-list.lg.detail.padding-block-end',
        'denhaag.description-list.lg.detail.padding-block-start',
        'denhaag.description-list.lg.padding-inline-end',
        'denhaag.description-list.lg.padding-inline-start',
        'denhaag.description-list.lg.title.padding-block-end',
        'denhaag.description-list.lg.title.padding-block-start',
        'denhaag.description-list.title.color',
        'denhaag.description-list.title.font-weight',
        'denhaag.description-list.title.padding-block-end',
        'denhaag.description-list.title.padding-block-start',
      ],
    },
  },
  {
    storyId: 'react-denhaag-pagination--default',
    component: 'denhaag-pagination',
    group: STORY_GROUPS['PAGE_NUMBER_NAVIGATION'],
    name: 'Den Haag Page Number Navigation',
    render: () => <Pagination index={2} indexLimit={11} />,
    detectTokens: {
      anyOf: [
        'denhaag.pagination.arrow.font-size',
        'denhaag.pagination.arrow.size',
        'denhaag.pagination.border.radius',
        'denhaag.pagination.button.color',
        'denhaag.pagination.button.current.color',
        'denhaag.pagination.button.current.disabled.background-color',
        'denhaag.pagination.button.current.disabled.color',
        'denhaag.pagination.button.current.font-weight',
        'denhaag.pagination.button.disabled.color',
        'denhaag.pagination.button.hover.color',
        'denhaag.pagination.font.size',
        'denhaag.pagination.font.weight',
        'denhaag.pagination.margin-inline',
        'denhaag.pagination.size',
      ],
    },
  },
  {
    storyId: 'react-denhaag-language-navigation--default',
    component: 'denhaag-language-switcher',
    group: STORY_GROUPS['LANGUAGE_NAVIGATION'],
    name: 'Den Haag Language Navigation',
    render: () => (
      <LanguageSwitcherLogic
        label="Kies een taal"
        languages={[
          { id: 'nl', label: 'Nederlands', active: true, linkProps: { href: '#nl', hrefLang: 'nl', lang: 'nl' } },
          { id: 'en', label: 'English', linkProps: { href: '#en', hrefLang: 'en', lang: 'en' } },
          { id: 'de', label: 'Deutsch', linkProps: { href: '#de', hrefLang: 'de', lang: 'de' } },
          { id: 'fr', label: 'Français', linkProps: { href: '#fr', hrefLang: 'fr', lang: 'fr' } },
        ]}
      />
    ),
    detectTokens: {
      anyOf: [
        'denhaag.language-switcher.list.item.button.hover-text-decoration',
        'denhaag.language-switcher.list.item.button.icon.gap',
        'denhaag.language-switcher.list.item.button.icon.inset-block-start',
        'denhaag.language-switcher.list.item.button.icon.size',
        'denhaag.language-switcher.list.item.button.text-decoration',
        'denhaag.language-switcher.list.item.button.text-underline-offset',
        'denhaag.language-switcher.list.item.link.active.color',
        'denhaag.language-switcher.list.item.link.active.font-weight',
        'denhaag.language-switcher.list.item.link.active.icon.margin-block-end',
        'denhaag.language-switcher.list.item.link.active.icon.margin-block-start',
        'denhaag.language-switcher.list.item.link.active.icon.margin-inline-end',
        'denhaag.language-switcher.list.item.link.active.icon.margin-inline-start',
        'denhaag.language-switcher.list.item.link.active.icon.padding-block-start',
        'denhaag.language-switcher.list.item.link.active.icon.padding-inline-start',
        'denhaag.language-switcher.list.item.list-style',
        'denhaag.language-switcher.list.item.mobile.padding-block-end',
        'denhaag.language-switcher.list.item.mobile.padding-block-start',
        'denhaag.language-switcher.list.item.padding-block-end',
        'denhaag.language-switcher.list.item.padding-block-start',
        'denhaag.language-switcher.list.item.tablet.padding-block-end',
        'denhaag.language-switcher.list.item.tablet.padding-block-start',
        'denhaag.language-switcher.list.margin-block-end',
        'denhaag.language-switcher.list.margin-inline-start',
        'denhaag.language-switcher.list.padding-block-start',
        'denhaag.language-switcher.list.padding-inline-start',
        'denhaag.language-switcher.mobile-title.display',
      ],
    },
  },
  {
    storyId: 'react-denhaag-rich-text-content--default',
    component: 'denhaag-rich-text',
    group: STORY_GROUPS['RICH_TEXT_CONTENT'],
    name: 'Den Haag Rich Text Content',
    render: () => (
      <RichText>
        <Heading level={1}>Parkeervergunning aanvragen</Heading>
        <Paragraph>
          Woont u in een gebied waar u betaalt voor parkeren? Dan kunt u een parkeervergunning aanvragen.
        </Paragraph>
        <Heading level={2}>Wat heeft u nodig?</Heading>
        <UnorderedList className="denhaag-unordered-list">
          <UnorderedListItem>Uw DigiD</UnorderedListItem>
          <UnorderedListItem>Het kenteken van uw auto</UnorderedListItem>
          <UnorderedListItem>Uw rekeningnummer</UnorderedListItem>
        </UnorderedList>
        <Paragraph>U krijgt binnen 2 weken bericht van ons.</Paragraph>
      </RichText>
    ),
    detectTokens: {
      anyOf: [
        'denhaag.rich-text.acquaintance.margin-block-end',
        'denhaag.rich-text.best-friend.margin-block-end',
        'denhaag.rich-text.confidant.margin-block-end',
        'denhaag.rich-text.friend.margin-block-end',
        'denhaag.rich-text.stranger.margin-block-end',
      ],
    },
  },
  {
    storyId: 'react-denhaag-contact-timeline--default',
    component: 'denhaag-contact-timeline',
    group: STORY_GROUPS['CONTACT_TIMELINE'],
    name: 'Den Haag Contact Timeline',
    render: () => <ContactTimeline {...DENHAAG_CONTACT_TIMELINE_PROPS} />,
    detectTokens: {
      anyOf: [
        'denhaag.contact-timeline.step.details.desktop.margin-inline-start',
        'denhaag.contact-timeline.step.details.file.margin-block-end',
        'denhaag.contact-timeline.step.details.file.margin-block-start',
        'denhaag.contact-timeline.step.details.file.mobile.margin-block-end',
        'denhaag.contact-timeline.step.details.mobile.margin-inline-start',
        'denhaag.contact-timeline.step.details.sender.font.size',
        'denhaag.contact-timeline.step.details.sender.font.weight',
        'denhaag.contact-timeline.step.details.sender.margin-block-start',
        'denhaag.contact-timeline.step.distance',
        'denhaag.contact-timeline.step.header.channel.width',
        'denhaag.contact-timeline.step.header.date.width',
        'denhaag.contact-timeline.step.header.font-size',
        'denhaag.contact-timeline.step.header.line-height',
        'denhaag.contact-timeline.step.header.toggle.active.color',
        'denhaag.contact-timeline.step.header.toggle.focus.color',
        'denhaag.contact-timeline.step.header.toggle.gap',
        'denhaag.contact-timeline.step.header.toggle.hover.color',
        'denhaag.contact-timeline.step.marker.align-items',
        'denhaag.contact-timeline.step.marker.connector.bottom',
        'denhaag.contact-timeline.step.marker.connector.desktop.margin-inline-start',
        'denhaag.contact-timeline.step.marker.connector.mobile.margin-inline-start',
        'denhaag.contact-timeline.step.meta.gap',
        'denhaag.contact-timeline.step.meta.marker.color',
        'denhaag.contact-timeline.step.meta.marker.size',
        'denhaag.contact-timeline.step.padding-block-end',
      ],
    },
  },
  // {
  //   storyId: 'react-denhaag-avatar--default',
  //   component: 'denhaag-avatar',
  //   group: STORY_GROUPS.AVATAR,
  //   name: 'Den Haag Avatar',
  //   render: () => <Avatar>DS</Avatar>,
  // },
  // {
  //   storyId: 'react-denhaag-avatar--square',
  //   component: 'denhaag-avatar',
  //   group: STORY_GROUPS.AVATAR,
  //   name: 'Den Haag Avatar Square',
  //   render: () => <Avatar variant="square">DS</Avatar>,
  // },
  // {
  //   storyId: 'react-denhaag-avatar--image',
  //   component: 'denhaag-avatar',
  //   group: STORY_GROUPS.AVATAR,
  //   name: 'Den Haag Image Avatar',
  //   render: () => <Avatar alt="Planet Earth" src="https://c1.staticflickr.com/9/8486/8245351490_2746ef972c_b.jpg" />,
  // },
  // {
  //   storyId: 'react-denhaag-alert--default',
  //   component: 'denhaag-alert',
  //   name: 'Den Haag Error Alert ',
  //   group: STORY_GROUPS.ALERT,
  //   render: () => (
  //     <Alert
  //       action={{
  //         buttonText: 'Continue',
  //         onClick: function noRefCheck() {},
  //       }}
  //       text="Here comes text. This text provides additional details and actionable steps the user can take."
  //       title="Title"
  //       close={function noRefCheck() {}}
  //     />
  //   ),
  // },
  // {
  //   storyId: 'react-denhaag-alert--error',
  //   component: 'denhaag-alert',
  //   name: 'Den Haag Error Alert ',
  //   group: STORY_GROUPS.ALERT,
  //   render: () => (
  //     <Alert
  //       action={{
  //         buttonText: 'Continue',
  //         onClick: function noRefCheck() {},
  //       }}
  //       text="Here comes text. This text provides additional details and actionable steps the user can take."
  //       title="Title"
  //       variant="error"
  //       close={function noRefCheck() {}}
  //     />
  //   ),
  // },
  // {
  //   storyId: 'react-denhaag-alert--warning',
  //   component: 'denhaag-alert',
  //   name: 'Den Haag Warning Alert ',
  //   group: STORY_GROUPS.ALERT,
  //   render: () => (
  //     <Alert
  //       action={{
  //         buttonText: 'Continue',
  //         onClick: function noRefCheck() {},
  //       }}
  //       text="Here comes text. This text provides additional details and actionable steps the user can take."
  //       title="Title"
  //       variant="warning"
  //       close={function noRefCheck() {}}
  //     />
  //   ),
  // },
  // {
  //   storyId: 'react-denhaag-alert--success',
  //   component: 'denhaag-alert',
  //   name: 'Den Haag Success Alert ',
  //   group: STORY_GROUPS.ALERT,
  //   render: () => (
  //     <Alert
  //       action={{
  //         buttonText: 'Continue',
  //         onClick: function noRefCheck() {},
  //       }}
  //       text="Here comes text. This text provides additional details and actionable steps the user can take."
  //       title="Title"
  //       variant="success"
  //       close={function noRefCheck() {}}
  //     />
  //   ),
  // },
  // {
  //   storyId: 'react-denhaag-alert--info',
  //   component: 'denhaag-alert',
  //   name: 'Den Haag Info Alert ',
  //   group: STORY_GROUPS.ALERT,
  //   render: () => (
  //     <Alert
  //       action={{
  //         buttonText: 'Continue',
  //         onClick: function noRefCheck() {},
  //       }}
  //       text="Here comes text. This text provides additional details and actionable steps the user can take."
  //       title="Title"
  //       variant="info"
  //       close={function noRefCheck() {}}
  //     />
  //   ),
  // },
  // {
  //   storyId: 'react-denhaag-badgecounter--default',
  //   component: 'denhaag-badgecounter',
  //   name: 'Den Haag Badge Counter',
  //   render: () => <BadgeCounter>13</BadgeCounter>,
  // },
  // {
  //   storyId: 'react-denhaag-divider--default',
  //   component: 'denhaag-divider',
  //   name: 'Den Haag Default Divider',
  //   render: () => (
  //     <div>
  //       <p>Before the divider.</p>
  //       <Divider />
  //       <p>After the divider.</p>
  //     </div>
  //   ),
  // },
  // {
  //   storyId: 'react-denhaag-button--default',
  //   component: 'denhaag-button',
  //   name: 'Den Haag Default Button',
  //   render: () => <Button>Den Haag Button</Button>,
  // },
  // {
  //   storyId: 'react-denhaag-button--disabled',
  //   component: 'denhaag-button',
  //   state: true,
  //   name: 'Den Haag Disabled Button',
  //   render: () => <Button disabled>Den Haag Button</Button>,
  // },
  // {
  //   storyId: 'react-denhaag-button--primary-action',
  //   component: 'denhaag-button',
  //   name: 'Den Haag Primary Action Button',
  //   render: () => <Button variant="primary-action">Den Haag Button</Button>,
  // },
  // {
  //   storyId: 'react-denhaag-button--secondary-action',
  //   component: 'denhaag-button',
  //   name: 'Den Haag Secondary Action Button',
  //   render: () => <Button variant="secondary-action">Den Haag Button</Button>,
  // },
];
