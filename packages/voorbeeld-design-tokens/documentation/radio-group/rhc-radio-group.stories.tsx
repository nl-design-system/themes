import { FormFieldRadio, FormFieldRadioGroup } from '@rijkshuisstijl-community/components-react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  id: 'rhc-radio-group',
  title: 'Components/Radio Group/Rijkshuisstijl Community',
  component: FormFieldRadioGroup,
  parameters: { actions: { disable: true } },
  args: {
    label: 'Voor welk voertuig vraagt u een parkeervergunning aan?',
    description: 'U kunt per aanvraag één voertuig kiezen.',
  },
  render: (args) => (
    <FormFieldRadioGroup {...args}>
      <FormFieldRadio name="rhc-voertuig" value="auto" label="Personenauto" defaultChecked />
      <FormFieldRadio name="rhc-voertuig" value="motor" label="Motor" />
      <FormFieldRadio name="rhc-voertuig" value="bestelauto" label="Bestelauto" />
    </FormFieldRadioGroup>
  ),
} satisfies Meta<typeof FormFieldRadioGroup>;

type Story = StoryObj<typeof meta>;

export default meta;

// Een story met het voorbeeld thema
export const VoorbeeldTheme: Story = {
  name: 'Voorbeeld theme',
  parameters: { theme: 'voorbeeld-theme' },
};

// Een story met het thema van de organisatie die de component bijdraagt
export const RijkshuisstijlTheme: Story = {
  name: 'Rijkshuisstijl Community theme',
  parameters: { theme: 'rhc-theme' },
};
