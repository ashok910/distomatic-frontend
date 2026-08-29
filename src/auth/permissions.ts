export interface CurrentUser {
    id: number
    name: string
    email: string
    role: string
    role_id: number
    organization_id: number
    permissions: string[]
  }
  
  // =====================================================
  // GET CURRENT USER
  // =====================================================
  
  export function getCurrentUser(): CurrentUser | null {
    try {
      const user = localStorage.getItem("user")
  
      if (!user) {
        return null
      }
  
      return JSON.parse(user) as CurrentUser
    } catch (error) {
      console.error(
        "Failed to read current user:",
        error
      )
  
      return null
    }
  }
  
  // =====================================================
  // GET PERMISSIONS
  // =====================================================
  
  export function getPermissions(): string[] {
    const user = getCurrentUser()
  
    if (!user) {
      return []
    }
  
    return user.permissions || []
  }
  
  // =====================================================
  // CHECK SINGLE PERMISSION
  // =====================================================
  
  export function hasPermission(
    permission: string
  ): boolean {
    const permissions = getPermissions()
  
    return permissions.includes(permission)
  }
  
  // =====================================================
  // CHECK ANY PERMISSION
  // =====================================================
  
  export function hasAnyPermission(
    permissions: string[]
  ): boolean {
    const userPermissions = getPermissions()
  
    return permissions.some(
      (permission) =>
        userPermissions.includes(permission)
    )
  }
  
  // =====================================================
  // CHECK ALL PERMISSIONS
  // =====================================================
  
  export function hasAllPermissions(
    permissions: string[]
  ): boolean {
    const userPermissions = getPermissions()
  
    return permissions.every(
      (permission) =>
        userPermissions.includes(permission)
    )
  }
  
  // =====================================================
  // GET CURRENT ROLE
  // =====================================================
  
  export function getCurrentRole(): string | null {
    const user = getCurrentUser()
  
    return user?.role ?? null
  }
  
  // =====================================================
  // GET ORGANIZATION ID
  // =====================================================
  
  export function getOrganizationId(): number | null {
    const user = getCurrentUser()
  
    return user?.organization_id ?? null
  }
  
  // =====================================================
  // IS OWNER
  // =====================================================
  
  export function isOwner(): boolean {
    return getCurrentRole() === "OWNER"
  }