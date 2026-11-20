import { useLocation } from '@rspress/core/runtime';
import {
  Banner,
  DocLayout as BasicDocLayout,
  HomeHero as BasicHomeHero,
  HomeLayout as BasicHomeLayout,
  PackageManagerTabs,
  type DocLayoutProps,
  type HomeHeroProps,
  type HomeLayoutProps,
} from '@rspress/core/theme-original';
import { NavIcon } from '@rstack-dev/doc-ui/nav-icon';
import { CssModificationProvider } from '../components/CssModificationContext';
import { CssStyleSync } from '../components/CssStyleSync';
import { SlotPreview, SlotPreviewLayout } from '../components/SlotPreview';
import { Callout, Prompt, Tag } from './components';
import { BlogBackButton } from './components/BlogBackButton';
import { HeroInteractive } from './components/HeroInteractive';
import { HomeSections } from './components/HomeSections';
import { ToolStack } from './components/ToolStack';
import { PresetOutline } from './components/PresetDocChrome';
import { defaultThemePresetId, themePresets } from './presets/registry';
import {
  useThemePreset,
  ThemePresetProvider,
} from './presets/ThemePresetProvider';
import './index.css';

function HomeLayout(props: HomeLayoutProps) {
  return (
    <BasicHomeLayout
      {...props}
      afterFeatures={
        <SlotPreview name="afterFeatures">
          {props.afterFeatures}
          <HomeSections />
          <ToolStack />
        </SlotPreview>
      }
      afterHeroActions={
        <div className="rp-doc home-install">
          <PackageManagerTabs command="create rspress@latest" />
        </div>
      }
    />
  );
}

const HomeHero = ({ image: _, ...otherProps }: HomeHeroProps) => {
  return <BasicHomeHero image={<HeroInteractive />} {...otherProps} />;
};

const Layout = () => (
  <CssModificationProvider>
    <ThemePresetProvider
      presets={themePresets}
      defaultPresetId={defaultThemePresetId}
    >
      <CssStyleSync />
      <WebsiteLayout />
    </ThemePresetProvider>
  </CssModificationProvider>
);

function WebsiteLayout() {
  const { pathname } = useLocation();
  const { activePreset, activeModule } = useThemePreset();
  const isHomePage = pathname === '/' || pathname === '/zh/';

  return (
    <SlotPreviewLayout
      layout={activeModule?.Layout}
      themeKey={activePreset.id}
      beforeNav={
        isHomePage ? (
          <Banner
            href={'https://github.com/dragomano/rspress-russian'}
            message={'Поставьте лайк репозиторию перевода'}
            storageKey="rp-banner-rspress-custom-theme-v2-closed"
          />
        ) : null
      }
      beforeNavTitle={<NavIcon />}
    />
  );
};

const DocLayout = (props: DocLayoutProps) => {
  return (
    <BasicDocLayout
      {...props}
      beforeDocContent={
        <SlotPreview name="beforeDocContent">
          <BlogBackButton />
          {props.beforeDocContent}
        </SlotPreview>
      }
    />
  );
};

export * from '@rspress/core/theme-original';
export { DocLayout, HomeHero, HomeLayout, Layout, Callout, PresetOutline as Outline, Prompt, Tag };
