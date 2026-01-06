import type { ModuleInstance } from './main.js'
import { EntityPicker } from './feedbacks.js'
import type { CompanionActionInfo } from '@companion-module/base'

export function UpdateActions(self: ModuleInstance): void {
	const subscribeEntityPicker = (action: CompanionActionInfo): void => {
		const entityId = String(action.options.entity_id)
		console.log(`[SUBSCRIBE] Update entity for '${entityId}' - This WORKS.`)
	}

	const unsubscribeEntityPicker = (action: CompanionActionInfo): void => {
		const entityId = String(action.options.entity_id)
		console.log(`[UNSUBSCRIBE] Update entity for '${entityId}'`)
	}

	self.setActionDefinitions({
		sample_action: {
			name: 'My First Action',
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Test',
					default: 5,
					min: 0,
					max: 100,
				},
			],
			callback: async (event) => {
				console.log('Hello world!', event.options.num)
			},
		},
		SubscribeActionWorking: {
			name: 'Updating Entities Works Here',
			options: [EntityPicker()],
			callback: async (event) => {
				console.log('Hello world!', event.options.num)
			},
			subscribe: subscribeEntityPicker,
			unsubscribe: unsubscribeEntityPicker,
		},
	})
}
