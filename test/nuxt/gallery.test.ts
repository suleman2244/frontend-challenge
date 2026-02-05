import { describe, it, expect } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { ref } from 'vue'
import Gallery from '../../pages/gallery.vue'

mockNuxtImport('useFetch', () => {
    return () => Promise.resolve({
        data: ref({
            '1': {
                name: 'Leanne Graham',
                photos: [
                    { id: 1, title: 'Photo 1', userId: 1, picture: 'http://placehold.it/100' }
                ],
                stats: { albums: 5, posts: 10, comments: 20 }
            }
        }),
        pending: ref(false),
        error: ref(null)
    })
})

describe('Gallery Page', () => {
    it('renders users and images correctly', async () => {
        const component = await mountSuspended(Gallery)

        expect(component.text()).toContain('Leanne Graham')

        expect(component.text()).toContain('Albums: 5')
        expect(component.text()).toContain('Posts: 10')
        expect(component.text()).toContain('Comments: 20')

        const img = component.find('img')
        expect(img.exists()).toBe(true)
        expect(img.attributes('src')).toBe('http://placehold.it/100')
    })
})
