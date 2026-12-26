import { Router } from 'express'
import { postAudit } from '../controllers/audit.js'

const router = Router()
router.post('/', postAudit)

export default router