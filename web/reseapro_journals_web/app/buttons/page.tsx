import Image from "next/image";
import {
  IconButton,
  PrimaryButton,
  PrimaryLeftIcon,
  PrimaryRightIcon,
  SecondaryButton,
  SecondaryLeftIcon,
  SecondaryRightIcon,
  TertiaryButton,
  TertiaryLeftIcon,
  TertiaryRightIcon,
} from "@/assets/buttons";
import { Card } from "@/assets/cards";
import { Form } from "@/assets/forms";
import { InputField } from "@/assets/textbox";
import { DesignCheckbox, DesignRadio } from "@/assets/inputs/choice/ChoiceBox";
import DesignSelect from "@/assets/inputs/select/DesignSelect";
import PhoneInput, { type Country } from "@/components/auth/PhoneInput";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AdvancedSearchIcon from "@/assets/icons/button-icon/advanced-search.svg";
import ArrowRightIcon from "@/assets/icons/button-icon/arrow-right.svg";
import ArrowUpRightIcon from "@/assets/icons/button-icon/arrow-up-right.svg";
import SearchIcon from "@/assets/icons/button-icon/search.svg";
import UserIcon from "@/assets/icons/button-icon/user.svg";
import styles from "./buttons-preview.module.css";

const previewCountries: Country[] = [
  { iso2: "in", name: "India", dialCode: "+91" },
  { iso2: "us", name: "United States", dialCode: "+1" },
  { iso2: "gb", name: "United Kingdom", dialCode: "+44" },
];

const iconAssets = [
  { name: "Advanced search", icon: AdvancedSearchIcon },
  { name: "Arrow right", icon: ArrowRightIcon },
  { name: "Arrow up right", icon: ArrowUpRightIcon },
  { name: "Search", icon: SearchIcon },
  { name: "User", icon: UserIcon },
];

const buttonSizes = ["sm", "md", "lg"] as const;

export default function ButtonsPage() {
  return (
    <>
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Reseapro Journals · UI assets</p>
        <h1>Buttons &amp; Inputs</h1>
        <p className={styles.description}>
          Preview the button families, input field states, icon placements, and
          the shared SVG assets.
        </p>
      </header>

      <section className={styles.grid} aria-label="Button families">
        <article className={styles.card}>
          <div className={styles.cardHeading}>
            <div>
              <p className={styles.cardIndex}>01</p>
              <h2>Icon button</h2>
            </div>
            <span className={styles.code}>IconButton</span>
          </div>
          <p className={styles.cardDescription}>
            Compact square action. The accessible label is read by assistive
            technology.
          </p>
          <div className={styles.preview}>
            {buttonSizes.map((size) => (
              <div className={styles.sample} key={size}>
                <IconButton label={`Search (${size})`} size={size} />
                <span>{size}</span>
              </div>
            ))}
          </div>
          <div className={styles.stateRow}>
            <div className={styles.sample}>
              <IconButton label="Search disabled" disabled />
              <span>Disabled</span>
            </div>
            <div className={styles.sample}>
              <IconButton label="Search loading" loading />
              <span>Loading</span>
            </div>
          </div>
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeading}>
            <div>
              <p className={styles.cardIndex}>02</p>
              <h2>Tertiary button</h2>
            </div>
            <span className={styles.code}>TertiaryButton</span>
          </div>
          <p className={styles.cardDescription}>
            Text action with the reference arrow on the right. Icons can be
            replaced, moved, or used on both sides.
          </p>
          <div className={styles.preview}>
            {buttonSizes.map((size) => (
              <div className={styles.sample} key={size}>
                <TertiaryButton size={size}>{`Button ${size}`}</TertiaryButton>
                <span>{size}</span>
              </div>
            ))}
          </div>
          <div className={styles.iconExamples}>
            <div className={styles.iconOption}>
              <TertiaryButton leftIcon={<TertiaryLeftIcon />} rightIcon={null}>
                Advance Search
              </TertiaryButton>
              <span>Left icon</span>
            </div>
            <div className={styles.iconOption}>
              <TertiaryButton rightIcon={<TertiaryRightIcon />}>
                Button Text
              </TertiaryButton>
              <span>Right icon</span>
            </div>
            <div className={styles.iconOption}>
              <TertiaryButton
                leftIcon={<TertiaryLeftIcon />}
                rightIcon={<TertiaryRightIcon />}
              >
                Button Text
              </TertiaryButton>
              <span>Both icons</span>
            </div>
          </div>
          <div className={styles.stateRow}>
            <div className={styles.sample}>
              <TertiaryButton disabled>Disabled</TertiaryButton>
            </div>
            <div className={styles.sample}>
              <TertiaryButton loading>Loading</TertiaryButton>
            </div>
          </div>
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeading}>
            <div>
              <p className={styles.cardIndex}>03</p>
              <h2>Secondary button</h2>
            </div>
            <span className={styles.code}>SecondaryButton</span>
          </div>
          <p className={styles.cardDescription}>
            Light filled action with the user icon by default. Left and right
            icon props accept any React node.
          </p>
          <div className={styles.preview}>
            {buttonSizes.map((size) => (
              <div className={styles.sample} key={size}>
                <SecondaryButton size={size}>{`Login ${size}`}</SecondaryButton>
                <span>{size}</span>
              </div>
            ))}
          </div>
          <div className={styles.iconExamples}>
            <div className={styles.iconOption}>
              <SecondaryButton leftIcon={<SecondaryLeftIcon />} rightIcon={null}>
                Login / Register
              </SecondaryButton>
              <span>Left icon</span>
            </div>
            <div className={styles.iconOption}>
              <SecondaryButton
                leftIcon={null}
                rightIcon={<SecondaryRightIcon />}
              >
                Login / Register
              </SecondaryButton>
              <span>Right icon</span>
            </div>
            <div className={styles.iconOption}>
              <SecondaryButton
                leftIcon={<SecondaryLeftIcon />}
                rightIcon={<SecondaryRightIcon />}
              >
                Login / Register
              </SecondaryButton>
              <span>Both icons</span>
            </div>
          </div>
          <div className={styles.stateRow}>
            <div className={styles.sample}>
              <SecondaryButton disabled>Disabled</SecondaryButton>
            </div>
            <div className={styles.sample}>
              <SecondaryButton loading>Loading</SecondaryButton>
            </div>
          </div>
        </article>

        <article className={`${styles.card} ${styles.darkCard}`}>
          <div className={styles.cardHeading}>
            <div>
              <p className={styles.cardIndex}>04</p>
              <h2>Primary button</h2>
            </div>
            <span className={styles.code}>PrimaryButton</span>
          </div>
          <p className={styles.cardDescription}>
            Blue outlined action on a dark surface, matching the supplied
            primary reference.
          </p>
          <div className={styles.preview}>
            {buttonSizes.map((size) => (
              <div className={styles.sample} key={size}>
                <PrimaryButton size={size}>{`Login ${size}`}</PrimaryButton>
                <span>{size}</span>
              </div>
            ))}
          </div>
          <div className={styles.iconExamples}>
            <div className={styles.iconOption}>
              <PrimaryButton leftIcon={<PrimaryLeftIcon />} rightIcon={null}>
                Login / Register
              </PrimaryButton>
              <span>Left icon</span>
            </div>
            <div className={styles.iconOption}>
              <PrimaryButton leftIcon={null} rightIcon={<PrimaryRightIcon />}>
                Submit Manuscript
              </PrimaryButton>
              <span>Right icon</span>
            </div>
            <div className={styles.iconOption}>
              <PrimaryButton
                leftIcon={<PrimaryLeftIcon />}
                rightIcon={<PrimaryRightIcon />}
              >
                Login / Register
              </PrimaryButton>
              <span>Both icons</span>
            </div>
          </div>
          <div className={styles.stateRow}>
            <div className={styles.sample}>
              <PrimaryButton disabled>Disabled</PrimaryButton>
            </div>
            <div className={styles.sample}>
              <PrimaryButton loading>Loading</PrimaryButton>
            </div>
          </div>
        </article>
      </section>

      <section className={styles.iconSection} aria-labelledby="icons-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Shared SVG assets</p>
            <h2 id="icons-title">Button icons</h2>
          </div>
          <p>All source icons live in assets/icons/button-icon/.</p>
        </div>
        <div className={styles.iconGrid}>
          {iconAssets.map(({ name, icon }) => (
            <div className={styles.iconTile} key={name}>
              <span className={styles.iconCanvas}>
                <Image src={icon} alt="" aria-hidden="true" />
              </span>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.inputSection} aria-labelledby="input-states-title">
        <div className={styles.inputSectionHeading}>
          <p className={styles.eyebrow}>Reusable text field</p>
          <h2 id="input-states-title">Input Field States</h2>
        </div>
        <div className={styles.inputGrid}>
          <article className={styles.inputSample}>
            <h3>Default</h3>
            <InputField
              aria-label="Default email input"
              placeholder="Enter your email address"
              helperText="Normal input, ready for interaction"
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Hover</h3>
            <InputField
              aria-label="Hovered email input preview"
              placeholder="Enter your email address"
              previewState="hover"
              helperText="Mouse pointer is over the input"
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Focused</h3>
            <InputField
              aria-label="Focused email input preview"
              placeholder="Enter your email address"
              previewState="focused"
              helperText="Input is active and ready for typing"
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Filled</h3>
            <InputField
              aria-label="Filled email input"
              defaultValue="hello@example.com"
              helperText="Input contains a value"
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Error</h3>
            <InputField
              aria-label="Email input with validation error"
              defaultValue="Invalid email"
              status="error"
              statusMessage="Enter a valid email address."
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Success</h3>
            <InputField
              aria-label="Email input with successful validation"
              defaultValue="hello@example.com"
              status="success"
              statusMessage="Email address verified."
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Disabled</h3>
            <InputField
              aria-label="Disabled email input"
              placeholder="Enter your email address"
              disabled
              helperText="Cannot be edited or focused"
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Read-only</h3>
            <InputField
              aria-label="Read-only email input"
              defaultValue="hello@example.com"
              readOnly
              helperText="Value can be selected but not changed"
            />
          </article>
          <article className={styles.inputSample}>
            <h3>Loading</h3>
            <InputField
              aria-label="Email input loading preview"
              placeholder="Checking email..."
              status="loading"
              statusMessage="Field is checking or fetching data"
            />
          </article>
        </div>
      </section>
      <section className={styles.inputSection} aria-labelledby="phone-input-title">
        <div className={styles.inputSectionHeading}>
          <p className={styles.eyebrow}>Reusable phone field</p>
          <h2 id="phone-input-title">Phone Input States</h2>
        </div>
        <div className={styles.inputGrid}>
          <article className={styles.inputSample}>
            <h3>Default</h3>
            <PhoneInput id="preview-phone-default" value="" country={previewCountries[0]} countries={previewCountries} onChange={undefined} />
          </article>
          <article className={styles.inputSample}>
            <h3>Hover</h3>
            <PhoneInput id="preview-phone-hover" value="" country={previewCountries[0]} countries={previewCountries} previewState="hover" onChange={undefined} />
          </article>
          <article className={styles.inputSample}>
            <h3>Focused</h3>
            <PhoneInput id="preview-phone-focused" value="" country={previewCountries[0]} countries={previewCountries} previewState="focused" onChange={undefined} />
          </article>
          <article className={styles.inputSample}>
            <h3>Error</h3>
            <PhoneInput id="preview-phone-error" value="123" country={previewCountries[0]} countries={previewCountries} status="error" statusMessage="Enter a valid phone number." onChange={undefined} />
          </article>
        </div>
      </section>
      <section className={styles.inputSection} aria-labelledby="dropdown-title">
        <div className={styles.inputSectionHeading}>
          <p className={styles.eyebrow}>Reusable select field</p>
          <h2 id="dropdown-title">Dropdown States</h2>
        </div>
        <div className={styles.inputGrid}>
          <article className={styles.inputSample}>
            <h3>Default</h3>
            <DesignSelect id="preview-select-default" label="Salutation" value=""><option value="">Select</option><option value="mr">Mr</option><option value="ms">Ms</option></DesignSelect>
          </article>
          <article className={styles.inputSample}>
            <h3>Hover</h3>
            <DesignSelect id="preview-select-hover" label="Salutation" value="" previewState="hover"><option value="">Select</option><option value="mr">Mr</option><option value="ms">Ms</option></DesignSelect>
          </article>
          <article className={styles.inputSample}>
            <h3>Focused</h3>
            <DesignSelect id="preview-select-focused" label="Salutation" value="" previewState="focused"><option value="">Select</option><option value="mr">Mr</option><option value="ms">Ms</option></DesignSelect>
          </article>
          <article className={styles.inputSample}>
            <h3>Error</h3>
            <DesignSelect id="preview-select-error" label="Salutation" value="" status="error" statusMessage="Select a salutation."><option value="">Select</option><option value="mr">Mr</option><option value="ms">Ms</option></DesignSelect>
          </article>
        </div>
      </section>
      <section className={styles.inputSection} aria-labelledby="choice-title">
        <div className={styles.inputSectionHeading}>
          <p className={styles.eyebrow}>Reusable choice controls</p>
          <h2 id="choice-title">Checkbox &amp; Radio Button States</h2>
        </div>
        <div className={styles.choiceGrid}>
          <article className={styles.choiceSample}>
            <h3>Checkbox</h3>
            <div className={styles.choiceStateGrid}>
              <DesignCheckbox label="Default checkbox" />
              <DesignCheckbox label="Checked checkbox" defaultChecked />
              <DesignCheckbox label="Hover checkbox" previewState="hover" />
              <DesignCheckbox label="Focused checkbox" previewState="focused" />
              <DesignCheckbox label="Disabled checkbox" disabled />
            </div>
          </article>
          <article className={styles.choiceSample}>
            <h3>Radio button</h3>
            <div className={styles.choiceStateGrid}>
              <DesignRadio name="preview-radio" label="Default radio" />
              <DesignRadio name="preview-radio-selected" label="Selected radio" defaultChecked />
              <DesignRadio name="preview-radio-hover" label="Hover radio" previewState="hover" />
              <DesignRadio name="preview-radio-focused" label="Focused radio" previewState="focused" />
              <DesignRadio name="preview-radio-disabled" label="Disabled radio" disabled />
            </div>
          </article>
        </div>
      </section>
      <section className={styles.inputSection} aria-labelledby="form-component-title">
        <div className={styles.inputSectionHeading}>
          <p className={styles.eyebrow}>Reusable form shell</p>
          <h2 id="form-component-title">Form Component</h2>
        </div>
        <p className={styles.cardSectionDescription}>
          Use the shared Form to wrap feature-specific fields and submit actions. It accepts native form attributes;
          fields, layout, and submission behavior remain configurable by each feature.
        </p>
        <div className={styles.cardPreviewGrid}>
          <Card as="article" variant="outlined" padding="lg" radius="md">
            <p className={styles.cardPreviewVariant}>Live example</p>
            <Form action="/buttons" method="get">
              <InputField
                label="Search example"
                name="q"
                placeholder="Enter a search term"
                type="search"
              />
              <div style={{ marginTop: "var(--spacing-16)" }}>
                <PrimaryButton type="submit">Submit form</PrimaryButton>
              </div>
            </Form>
          </Card>
          <Card as="article" variant="outlined" padding="lg" radius="md">
            <p className={styles.cardPreviewVariant}>Component</p>
            <h3>Form</h3>
            <p>Import from <code>@/assets/forms</code> and compose it with shared fields and buttons.</p>
          </Card>
        </div>
      </section>
      <section className={styles.cardSection} aria-labelledby="card-shell-title">
        <div className={styles.inputSectionHeading}>
          <p className={styles.eyebrow}>Reusable container</p>
          <h2 id="card-shell-title">Universal Card</h2>
        </div>
        <p className={styles.cardSectionDescription}>
          Each card uses the same shell with different surface variants. Add your own
          content or compose a separate card design inside it.
        </p>
        <div className={styles.cardPreviewGrid}>
          <Card as="article" variant="plain" padding="lg" radius="md">
            <p className={styles.cardPreviewVariant}>Plain</p>
            <h3>Card content</h3>
            <p>Place a custom card design or content here.</p>
          </Card>
          <Card as="article" variant="outlined" padding="lg" radius="md">
            <p className={styles.cardPreviewVariant}>Outlined</p>
            <h3>Card content</h3>
            <p>Place a custom card design or content here.</p>
          </Card>
          <Card as="article" variant="elevated" padding="lg" radius="md">
            <p className={styles.cardPreviewVariant}>Elevated</p>
            <h3>Card content</h3>
            <p>Place a custom card design or content here.</p>
          </Card>
        </div>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
