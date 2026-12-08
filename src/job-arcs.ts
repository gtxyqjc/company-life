import { BIGTECH_ARCS } from './arcs-bigtech'
import { FIELD_ARCS } from './arcs-field'
import { FOREIGN_ARCS } from './arcs-foreign'
import { OUTSOURCE_ARCS } from './arcs-outsource'
import { SOE_ARCS } from './arcs-soe'
import { STARTUP_ARCS } from './arcs-startup'

export const JOB_ARCS = [
  ...BIGTECH_ARCS,
  ...STARTUP_ARCS,
  ...FOREIGN_ARCS,
  ...SOE_ARCS,
  ...OUTSOURCE_ARCS,
  ...FIELD_ARCS,
]
