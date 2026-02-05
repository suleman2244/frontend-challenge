import { describe, it, expect, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import UserPage from '../../pages/user/[id].vue'

mockNuxtImport('useRoute', () => {
    return () => ({ params: { id: '1' } })
})

global.fetch = vi.fn(() => Promise.resolve({
    json: () => Promise.resolve([
        { id: 1, userId: 1, title: 'Test Todo 1', completed: false },
        { id: 2, userId: 1, title: 'Test Todo 2', completed: true }
    ])
})) as any

describe('User Todo Page', () => {
    it('renders todo list correctly', async () => {
        const component = await mountSuspended(UserPage)

        expect(component.text()).toContain("User Todo's")

        expect(component.text()).toContain('Test Todo 1')
        expect(component.text()).toContain('Test Todo 2')

        expect(component.text()).toContain('Filter Status:')
        expect(component.text()).toContain('Limit Items:')

        const checkboxes = component.findAll('input[type="checkbox"].native-cb')
        expect(checkboxes.length).toBe(2)
    })
})
