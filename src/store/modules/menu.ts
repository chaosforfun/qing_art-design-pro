/**
 * 菜单状态管理模块
 *
 * 提供菜单数据和动态路由的状态管理
 *
 * ## 主要功能
 *
 * - 菜单列表存储和管理
 * - 首页路径配置
 * - 动态路由注册和移除
 * - 路由移除函数管理
 * - 菜单宽度配置
 * - 更多菜单路由的动态添加/移除
 *
 * ## 使用场景
 *
 * - 动态菜单加载和渲染
 * - 路由权限控制
 * - 首页路径动态设置
 * - 登出时清理动态路由
 * - 菜单展开/折叠时添加/移除更多菜单
 *
 * ## 工作流程
 *
 * 1. 获取菜单数据（前端/后端模式）
 * 2. 设置菜单列表和首页路径
 * 3. 注册动态路由并保存移除函数
 * 4. 登出时调用移除函数清理路由
 * 5. 菜单展开时添加更多菜单，折叠时移除
 *
 * @module store/modules/menu
 * @author Art Design Pro Team
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { AppRouteRecord } from '@/types/router'
import { getFirstMenuPath } from '@/utils'
import { HOME_PAGE_PATH } from '@/router'
import { moreMenuRoutes } from '@/router/modules/moreMenu'
// import { router } from '@/router'
// import { RouteTransformer } from '@/router/core'
// import { ComponentLoader } from '@/router/core'

/**
 * 菜单状态管理
 * 管理应用的菜单列表、首页路径、菜单宽度和动态路由移除函数
 */
export const useMenuStore = defineStore('menuStore', () => {
  /** 首页路径 */
  const homePath = ref(HOME_PAGE_PATH)
  /** 原始菜单列表（不含更多菜单） */
  const originalMenuList = ref<AppRouteRecord[]>([])
  /** 当前菜单列表（可能包含更多菜单） */
  const menuList = ref<AppRouteRecord[]>([])
  /** 菜单宽度 */
  const menuWidth = ref('')
  /** 存储路由移除函数的数组 */
  const removeRouteFns = ref<(() => void)[]>([])
  /** 更多菜单的路由移除函数 */
  const moreMenuRemoveFns = ref<(() => void)[]>([])
  /** 标记更多菜单是否已添加到菜单列表 */
  const moreMenuAdded = ref(false)

  /**
   * 设置菜单列表
   * @param list 菜单路由记录数组
   */
  const setMenuList = (list: AppRouteRecord[]) => {
    originalMenuList.value = list
    menuList.value = [...list]
    setHomePath(HOME_PAGE_PATH || getFirstMenuPath(list))
  }

  /**
   * 获取首页路径
   * @returns 首页路径字符串
   */
  const getHomePath = () => homePath.value

  /**
   * 设置主页路径
   * @param path 主页路径
   */
  const setHomePath = (path: string) => {
    homePath.value = path
  }

  /**
   * 添加路由移除函数
   * @param fns 要添加的路由移除函数数组
   */
  const addRemoveRouteFns = (fns: (() => void)[]) => {
    removeRouteFns.value.push(...fns)
  }

  /**
   * 移除所有动态路由
   * 执行所有存储的路由移除函数并清空数组
   */
  const removeAllDynamicRoutes = () => {
    removeRouteFns.value.forEach((fn) => fn())
    removeRouteFns.value = []
  }

  /**
   * 清空路由移除函数数组
   */
  const clearRemoveRouteFns = () => {
    removeRouteFns.value = []
  }

  /**
   * 添加更多菜单到菜单列表并注册路由
   */
  const addMoreMenu = () => {
    if (moreMenuAdded.value) {
      return
    }

    // 添加到菜单列表
    menuList.value = [...originalMenuList.value, ...moreMenuRoutes]
    moreMenuAdded.value = true

    // // 注册路由
    // const componentLoader = new ComponentLoader()
    // const routeTransformer = new RouteTransformer(componentLoader)

    // moreMenuRoutes.forEach((route) => {
    //   if (route.name && !router.hasRoute(route.name)) {
    //     const routeConfig = routeTransformer.transform(route)
    //     const removeFn = router.addRoute(routeConfig as any)
    //     moreMenuRemoveFns.value.push(removeFn)
    //   }
    // })
  }

  /**
   * 从菜单列表中移除更多菜单并移除路由
   */
  const removeMoreMenu = () => {
    if (!moreMenuAdded.value) {
      return
    }

    // 从菜单列表中移除
    menuList.value = [...originalMenuList.value]
    moreMenuAdded.value = false

    // 移除路由
    moreMenuRemoveFns.value.forEach((fn) => fn())
    moreMenuRemoveFns.value = []
  }

  return {
    menuList,
    menuWidth,
    removeRouteFns,
    setMenuList,
    getHomePath,
    setHomePath,
    addRemoveRouteFns,
    removeAllDynamicRoutes,
    clearRemoveRouteFns,
    addMoreMenu,
    removeMoreMenu
  }
})
