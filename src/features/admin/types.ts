/** Admin domain types — S2 admin sub-phase me src/types se yahan
 * move hue. Definitions byte-identical hain; src/types/index.ts
 * inhe re-export karta hai taake @/types imports (api layer) na
 * tooten. Paginated shared hai, wo src/types me hi rehta hai. */

export interface Permission {
  id: string;
  key: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string | null;
  level: number;
  isSystem: boolean;
  permissions?: Permission[];
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  targetType?: string | null;
  targetId?: string | null;
  details?: Record<string, unknown> | null;
  createdAt: string;
}

export interface UploadResult {
  url: string;
  publicId: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}
