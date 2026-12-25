import {defineCliConfig} from 'sanity/cli'
import {projectId, dataset} from './sanity.project.js'

export default defineCliConfig({
  api: {projectId, dataset},
  // Address of the deployed Studio: https://alpha-fitness.sanity.studio
  studioHost: 'alpha-fitness',
  deployment: {autoUpdates: true},
})
