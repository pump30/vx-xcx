Component({
  properties: {
    title: { type: String, value: '' },
    desc: { type: String, value: '' },
    icon: { type: String, value: '' },
    accent: { type: String, value: 'cyan' },
    meta: { type: Array, value: [] },
    url: { type: String, value: '' },
    active: { type: Boolean, value: false }
  },

  methods: {
    onTap() {
      this.triggerEvent('tap', { url: this.data.url })
    }
  }
})
