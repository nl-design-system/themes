import { STORY_GROUPS } from './component-stories-util';
import {
  DotBadge,
  Alert,
  Drawer,
  FormFieldCheckboxGroup,
  FormFieldCheckboxOption,
  FormFieldRadio,
  FormFieldRadioGroup,
  Heading,
  LanguageNavigationContent,
  LanguageNavigationItem,
  LanguageNavigationRoot,
  LanguageNavigationTrigger,
  Logo,
  Paragraph,
} from '@rijkshuisstijl-community/components-react';

export const RHC_COMPONENT_STORIES = [
  {
    storyId: 'react-rhc-dot-badge--default',
    component: 'rhc-dot-badge',
    group: STORY_GROUPS['BADGES'],
    name: 'Rijkshuisstijl Dot Badge',
    render: () => <DotBadge label={'Nieuw bericht'} />,
  },
  {
    storyId: 'react-rhc-logo--default',
    component: 'rhc-logo',
    group: STORY_GROUPS['LOGO'],
    name: 'Rijkshuisstijl Logo',
    render: () => <Logo organisation="Rijkshuisstijl-community" />,
    detectTokens: {
      anyOf: [
        'rhc.logo.caption.max-inline-size',
        'rhc.logo.color',
        'rhc.logo.column-gap',
        'rhc.logo.font-family',
        'rhc.logo.image.background-color',
        'rhc.logo.image.block-size',
        'rhc.logo.image.color',
        'rhc.logo.image.inline-size',
        'rhc.logo.margin-block-end',
        'rhc.logo.margin-block-start',
        'rhc.logo.margin-inline-end',
        'rhc.logo.margin-inline-start',
        'rhc.logo.rows',
        'rhc.logo.subtitle.font-size',
        'rhc.logo.subtitle.font-weight',
        'rhc.logo.subtitle.line-height',
        'rhc.logo.title.font-size',
        'rhc.logo.title.font-weight',
        'rhc.logo.title.line-height',
        'rhc.logo.title.padding-block-start',
      ],
    },
  },
  {
    storyId: 'react-rhc-alert--default',
    component: 'rhc-alert',
    group: STORY_GROUPS['ALERTS'],
    name: 'Rijkshuisstijl Alert',
    render: () => (
      <Alert type="info">
        <Heading level={3}>Heading</Heading>
        <Paragraph>Lorem ipsum dolor sit amet, consectetur ad isicing elit, sed do eiusmod</Paragraph>
      </Alert>
    ),
  },
  {
    storyId: 'react-rhc-checkbox-group--default',
    component: 'rhc-checkbox-group',
    group: STORY_GROUPS['CHECKBOX_GROUP'],
    name: 'Rijkshuisstijl Checkbox Group',
    render: () => (
      <FormFieldCheckboxGroup
        label="Hoe wilt u dat wij contact met u opnemen?"
        description="Wij nemen alleen contact met u op via de manieren die u kiest."
      >
        <FormFieldCheckboxOption name="contact" value="telefoon" label="Telefoon" defaultChecked />
        <FormFieldCheckboxOption name="contact" value="e-mail" label="E-mail" />
        <FormFieldCheckboxOption name="contact" value="brief" label="Brief" />
      </FormFieldCheckboxGroup>
    ),
    detectTokens: {
      anyOf: [
        'rhc.checkbox-group.padding-block-end',
        'rhc.checkbox-group.padding-block-start',
        'rhc.checkbox-group.row-gap',
      ],
    },
  },
  {
    storyId: 'react-rhc-drawer--default',
    component: 'rhc-drawer',
    group: STORY_GROUPS['DRAWER'],
    name: 'Rijkshuisstijl Drawer',
    render: () => (
      <div style={{ blockSize: '20rem', position: 'relative', transform: 'translateZ(0)' }}>
        <Drawer open align="inline-start">
          <Heading level={2}>Hulp bij uw aanvraag</Heading>
          <Paragraph>Heeft u vragen over uw parkeervergunning? Bel 14 030 of stuur ons een bericht.</Paragraph>
        </Drawer>
      </div>
    ),
  },
  {
    storyId: 'react-rhc-language-navigation--default',
    component: 'rhc-language-navigation',
    group: STORY_GROUPS['LANGUAGE_NAVIGATION'],
    name: 'Rijkshuisstijl Language Navigation',
    render: () => (
      <LanguageNavigationRoot aria-label="Taalkeuze" defaultOpen defaultSelectedLanguage="Nederlands">
        <LanguageNavigationTrigger />
        <LanguageNavigationContent>
          <LanguageNavigationItem href="#nl" lang="nl" languageName="Nederlands" />
          <LanguageNavigationItem href="#en" lang="en" languageName="English" localLanguageName="Engels" />
          <LanguageNavigationItem href="#de" lang="de" languageName="Deutsch" localLanguageName="Duits" />
          <LanguageNavigationItem href="#fr" lang="fr" languageName="Français" localLanguageName="Frans" />
        </LanguageNavigationContent>
      </LanguageNavigationRoot>
    ),
  },
  {
    storyId: 'react-rhc-radio-group--default',
    component: 'rhc-radio-group',
    group: STORY_GROUPS['RADIO_GROUP'],
    name: 'Rijkshuisstijl Radio Group',
    render: () => (
      <FormFieldRadioGroup
        label="Voor welk voertuig vraagt u een parkeervergunning aan?"
        description="U kunt per aanvraag één voertuig kiezen."
      >
        <FormFieldRadio name="rhc-voertuig" value="auto" label="Personenauto" defaultChecked />
        <FormFieldRadio name="rhc-voertuig" value="motor" label="Motor" />
        <FormFieldRadio name="rhc-voertuig" value="bestelauto" label="Bestelauto" />
      </FormFieldRadioGroup>
    ),
    detectTokens: {
      anyOf: ['rhc.radio-group.padding-block-end', 'rhc.radio-group.padding-block-start', 'rhc.radio-group.row-gap'],
    },
  },
];
