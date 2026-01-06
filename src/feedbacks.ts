import {
	combineRgb,
	CompanionFeedbackInfo,
	CompanionFeedbackValueEvent,
	CompanionInputFieldDropdown,
} from '@companion-module/base'
import type { ModuleInstance } from './main.js'

export function EntityPicker(): CompanionInputFieldDropdown {
	const choices = [
		{
			id: 'id-1',
			label: 'Option 1',
		},
		{
			id: 'id-2',
			label: 'Option 2',
		},
		{
			id: 'id-3',
			label: 'Option 3',
		},
	]

	return {
		type: 'dropdown',
		label: 'Entity',
		id: 'entity_id',
		default: choices[0]?.id ?? '',
		choices: choices,
	}
}

export function UpdateFeedbacks(self: ModuleInstance): void {
	const subscribeEntityPicker = (feedback: CompanionFeedbackInfo): void => {
		const entityId = String(feedback.options.entity_id)
		console.log(`[SUBSCRIBE] Update feedbacks for '${entityId}' - This is not called on dropdown change.`)
	}

	const unsubscribeEntityPicker = (feedback: CompanionFeedbackInfo): void => {
		const entityId = String(feedback.options.entity_id)
		console.log(`[UNSUBSCRIBE] Update feedbacks for '${entityId}' - This is not called on dropdown change`)
	}

	self.setFeedbackDefinitions({
		ChannelState: {
			name: 'Example Feedback',
			type: 'boolean',
			defaultStyle: {
				bgcolor: combineRgb(255, 0, 0),
				color: combineRgb(0, 0, 0),
			},
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Test',
					default: 5,
					min: 0,
					max: 10,
				},
			],
			callback: (feedback) => {
				console.log('Hello world!', feedback.options.num)
				if (Number(feedback.options.num) > 5) {
					return true
				} else {
					return false
				}
			},
		},
		BooleanFeedbackIssue: {
			type: 'boolean',
			name: 'Boolean Feedback Issue',
			description: 'Updates to the entity are never bubbled up',
			options: [EntityPicker()],
			callback: (_: CompanionFeedbackInfo) => false,
			subscribe: subscribeEntityPicker,
			unsubscribe: unsubscribeEntityPicker,
			defaultStyle: {
				bgcolor: combineRgb(255, 0, 0),
				color: combineRgb(0, 0, 0),
			},
		},
		ValueFeedbackIssue: {
			type: 'value',
			name: 'Value Feedback Issue',
			description: 'Updates to the entity are never bubbled up',
			options: [EntityPicker()],
			callback: (_: CompanionFeedbackValueEvent) => null,
			subscribe: subscribeEntityPicker,
			unsubscribe: unsubscribeEntityPicker,
		},
	})
}
