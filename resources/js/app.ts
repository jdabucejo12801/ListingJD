import '../css/app.css';
import { createApp, h, DefineComponent } from 'vue';
import { createInertiaApp, Head, Link } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { ZiggyVue } from '../../vendor/tightenco/ziggy';
import Layout from './Layout/Layout.vue';
import { initializeTheme } from './composables/useAppearance';

createInertiaApp({
  title: (title) => `Listing App - ${title}`,

  resolve: async (name) => {
    const pages = import.meta.glob<DefineComponent>('./pages/**/*.vue');

    // ✅ Correct way to dynamically import the page
    const importPage = pages[`./pages/${name}.vue`];
    if (!importPage) {
      console.error(`❌ Page not found: ./pages/${name}.vue`);
      throw new Error(`Page not found: ./pages/${name}.vue`);
    }

    const page = await importPage();
    page.default.layout = page.default.layout || Layout;
    return page;
  },

  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .use(ZiggyVue, (window as any).Ziggy)
      .component('Head', Head)
      .component('Link', Link)
      .mount(el);
  },

  progress: {
    color: 'red',
    includeCSS: true,
    showSpinner: false,
  },
});

initializeTheme();
