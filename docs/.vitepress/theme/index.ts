import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './custom.css'

import BrandMonogram from '../components/BrandMonogram.vue'
import AffiliateCta from '../components/AffiliateCta.vue'
import PagefindSearch from '../components/PagefindSearch.vue'
import SpeedObservatory from '../components/SpeedObservatory.vue'
import UnlockMatrix from '../components/UnlockMatrix.vue'
import NetworkTopology from '../components/NetworkTopology.vue'
import BrandDirectory from '../components/BrandDirectory.vue'
import BrandProfileView from '../components/BrandProfileView.vue'
import PackageComparator from '../components/PackageComparator.vue'
import TrafficCalculator from '../components/TrafficCalculator.vue'
import BudgetMatcher from '../components/BudgetMatcher.vue'
import ClientCompatibility from '../components/ClientCompatibility.vue'
import BrandCompareTool from '../components/BrandCompareTool.vue'
import HomeLanding from '../components/HomeLanding.vue'
import RelatedKnowledgeHub from '../components/RelatedKnowledgeHub.vue'
import FaqSection from '../components/FaqSection.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('BrandMonogram', BrandMonogram)
    app.component('AffiliateCta', AffiliateCta)
    app.component('PagefindSearch', PagefindSearch)
    app.component('SpeedObservatory', SpeedObservatory)
    app.component('UnlockMatrix', UnlockMatrix)
    app.component('NetworkTopology', NetworkTopology)
    app.component('BrandDirectory', BrandDirectory)
    app.component('BrandProfileView', BrandProfileView)
    app.component('PackageComparator', PackageComparator)
    app.component('TrafficCalculator', TrafficCalculator)
    app.component('BudgetMatcher', BudgetMatcher)
    app.component('ClientCompatibility', ClientCompatibility)
    app.component('BrandCompareTool', BrandCompareTool)
    app.component('HomeLanding', HomeLanding)
    app.component('RelatedKnowledgeHub', RelatedKnowledgeHub)
    app.component('FaqSection', FaqSection)
  }
} satisfies Theme
