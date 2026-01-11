
function createHtmlComponent(file) {
  return {
    data() {
      return { html: '<p>Loading...</p>' };
    },
    async mounted() {
      try {
        const res = await fetch(file);
        if (!res.ok) throw new Error('Failed to load');
        this.html = await res.text();
      } catch (err) {
        this.html = `<p style="color:red;">Error loading ${file}</p>`;
      }
    },
    template: `<div v-html="html"></div>`
  };
}

// Create components for each tab
const Home = createHtmlComponent('home.html');
const About = createHtmlComponent('about.html');
const Services = createHtmlComponent('services.html');
const Contact = createHtmlComponent('contact.html');

const app = Vue.createApp({
  data() {
    return {
      tabs: [
        { name: 'Home', label: 'Home' },
        { name: 'About', label: 'About' },
        { name: 'Services', label: 'Services' },
        { name: 'Contact', label: 'Contact' }
      ],
      currentTab: 'Home'
    };
  },
  components: { Home, About, Services, Contact }
});

app.mount('#app');
