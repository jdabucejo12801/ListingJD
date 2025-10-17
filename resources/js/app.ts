import '../css/app.css';
import { createInertiaApp, Head, Link } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createApp, h, DefineComponent } from 'vue';
import { ZiggyVue } from 'ziggy-js'; // ✅ correct import
import { initializeTheme } from './composables/useAppearance';
import Layout from './Layout/Layout.vue';

createInertiaApp({
  title: (title) => `Listing App ${title}`,

  resolve: async (name) => {
    const pages = import.meta.glob<DefineComponent>('./pages/**/*.vue');
    const page = await pages[`./pages/${name}.vue`]();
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
