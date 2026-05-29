<!-- 左侧菜单 或 双列菜单 -->
<template>
  <div
    class="layout-sidebar"
    v-if="showLeftMenu || isDualMenu"
    :class="{ 'no-border': menuList.length === 0 }"
  >
    <!-- 双列菜单（左侧） -->
    <div
      v-if="isDualMenu"
      class="dual-menu-left"
      :style="{ width: dualMenuShowText ? '98px' : '64px', background: getMenuTheme.background }"
    >
      <ArtLogo class="logo" @click="navigateToHome" />

      <ElScrollbar class="menu-scroll" style="flex: 1">
        <ul>
          <li v-for="menu in firstLevelMenus" :key="menu.path" @click="handleMenuJump(menu, true)">
            <ElTooltip
              class="box-item"
              effect="dark"
              :content="$t(menu.meta.title)"
              placement="right"
              :offset="15"
              :hide-after="0"
              :disabled="dualMenuShowText"
            >
              <div
                :class="{
                  'is-active': menu.meta.isFirstLevel
                    ? menu.path === route.path
                    : menu.path === firstLevelMenuPath
                }"
                :style="{
                  height: dualMenuShowText ? '68px' : '46px'
                }"
              >
                <ArtSvgIcon
                  class="menu-icon"
                  :icon="menu.meta.icon"
                  :style="{
                    marginBottom: dualMenuShowText ? '5px' : '0',
                    color: getMenuTheme.firstLevelIconColor
                  }"
                />
                <span
                  v-if="dualMenuShowText"
                  class="text-md"
                  :style="{ color: getMenuTheme.firstLevelTextColor }"
                >
                  {{ $t(menu.meta.title) }}
                </span>
                <div v-if="menu.meta.showBadge" class="art-badge art-badge-dual" />
              </div>
            </ElTooltip>
          </li>
        </ul>
      </ElScrollbar>

      <LeftBottomTool :showText="dualMenuShowText" @toggle="toggleDualMenuMode" />
    </div>

    <!-- 左侧菜单 || 双列菜单（右侧） -->
    <div
      v-show="menuList.length > 0"
      class="menu-left"
      :class="`menu-left-${getMenuTheme.theme} menu-left-${!menuOpen ? 'close' : 'open'}`"
      :style="{ background: sidebarMenuBackground }"
    >
      <!-- Logo、系统名称 -->
      <div
        class="header"
        :class="{ topLeftHeader: isTopLeftMenu }"
        @click="navigateToHome"
        :style="{
          background: sidebarMenuBackground
        }"
      >
        <ArtLogo v-if="!isDualMenu" class="logo" />

        <p
          :class="{ 'is-dual-menu-name': isDualMenu }"
          :style="{
            color: secondLevelTextColor,
            opacity: !menuOpen ? 0 : 1
          }"
        >
          {{ AppConfig.systemInfo.name }}
        </p>
      </div>
      <ElScrollbar :style="scrollbarStyle">
        <ElMenu
          :class="{ showTitle: dualMenuShowText }"
          :collapse="!menuOpen"
          :default-active="routerPath"
          :text-color="secondLevelTextColor"
          :unique-opened="uniqueOpened"
          :background-color="sidebarMenuBackground"
          :default-openeds="defaultOpenedMenus"
          :popper-class="`menu-left-popper menu-left-${getMenuTheme.theme}-popper`"
          :show-timeout="50"
          :hide-timeout="50"
        >
          <SidebarSubmenu
            :isDualMenu="isDualMenu"
            :list="menuList"
            :isMobile="isMobileMode"
            :theme="getMenuTheme"
            @close="handleMenuClose"
          />
        </ElMenu>
      </ElScrollbar>
      <LeftBottomTool v-if="!menuOpen" :showText="dualMenuShowText" @toggle="toggleDualMenuMode" />
      <div
        class="menu-model"
        @click="toggleMenuVisibility"
        :style="{
          opacity: !menuOpen ? 0 : 1,
          transform: showMobileModal ? 'scale(1)' : 'scale(0)'
        }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import AppConfig from '@/config'
  import { useSettingStore } from '@/store/modules/setting'
  import { MenuTypeEnum, FastButtonPositionEnum } from '@/enums/appEnum'
  import { useMenuStore } from '@/store/modules/menu'
  import { isIframe } from '@/utils/navigation'
  import { handleMenuJump } from '@/utils/navigation'
  import SidebarSubmenu from './widget/SidebarSubmenu.vue'
  import LeftBottomTool from './widget/LeftBottomTool.vue'
  import { useCommon } from '@/hooks/core/useCommon'
  import { useWindowSize, useTimeoutFn } from '@vueuse/core'

  defineOptions({ name: 'ArtSidebarMenu' })

  const MOBILE_BREAKPOINT = 800
  const ANIMATION_DELAY = 350
  const COLLAPSED_WITHOUT_TITLE = '64px'
  const COLLAPSED_WITH_TITLE = '96px'

  const route = useRoute()
  const router = useRouter()
  const settingStore = useSettingStore()

  const {
    getMenuOpenWidth,
    menuType,
    uniqueOpened,
    dualMenuShowText,
    menuOpen,
    getMenuTheme,
    fastButtonPosition
  } = storeToRefs(settingStore)

  // 组件内部状态
  const defaultOpenedMenus = ref<string[]>([])
  const isMobileMode = ref(false)
  const showMobileModal = ref(false)

  // 使用 VueUse 的窗口尺寸监听
  const { width } = useWindowSize()

  // 菜单宽度相关
  const menuopenwidth = computed(() => getMenuOpenWidth.value)
  const menuclosewidth = computed(() =>
    dualMenuShowText.value ? COLLAPSED_WITH_TITLE : COLLAPSED_WITHOUT_TITLE
  )

  // 菜单类型判断
  const isTopLeftMenu = computed(() => menuType.value === MenuTypeEnum.TOP_LEFT)
  const showLeftMenu = computed(
    () => menuType.value === MenuTypeEnum.LEFT || menuType.value === MenuTypeEnum.TOP_LEFT
  )
  const isDualMenu = computed(() => menuType.value === MenuTypeEnum.DUAL_MENU)

  // 移动端屏幕判断（使用 computed 避免重复计算）
  const isMobileScreen = computed(() => width.value < MOBILE_BREAKPOINT)

  // 路由相关
  const firstLevelMenuPath = computed(() => route.matched[0]?.path)
  const routerPath = computed(() => String(route.meta.activePath || route.path))

  // 获取 menu store
  const menuStore = useMenuStore()

  // 菜单数据
  const firstLevelMenus = computed(() => {
    return menuStore.menuList.filter((menu) => !menu.meta.isHide)
  })

  const menuList = computed(() => {
    const allMenus = menuStore.menuList

    // 如果不是顶部左侧菜单或双列菜单，直接返回完整菜单列表
    if (!isTopLeftMenu.value && !isDualMenu.value) {
      return allMenus
    }

    // 处理 iframe 路径
    if (isIframe(route.path)) {
      return findIframeMenuList(route.path, allMenus)
    }

    // 处理一级菜单
    if (route.meta.isFirstLevel) {
      return []
    }

    // 返回当前顶级路径对应的子菜单
    const currentTopPath = `/${route.path.split('/')[1]}`
    const currentMenu = allMenus.find((menu) => menu.path === currentTopPath)
    return currentMenu?.children ?? []
  })

  // 左侧菜单背景色（根据菜单类型选择不同的背景色）
  const sidebarMenuBackground = computed(() => {
    if (isTopLeftMenu.value) {
      return getMenuTheme.value.subBackground
    }
    return isDualMenu.value ? getMenuTheme.value.subBackground : getMenuTheme.value.background
  })

  // 二级菜单文本颜色
  const secondLevelTextColor = computed(() => {
    if (isTopLeftMenu.value) {
      return getMenuTheme.value.secondLevelTextColor
    }
    return isDualMenu.value
      ? getMenuTheme.value.secondLevelTextColor
      : getMenuTheme.value.firstLevelIconColor
  })

  // 双列菜单收起时的滚动条样式
  const scrollbarStyle = computed(() => {
    const isCollapsed = isDualMenu.value && !menuOpen.value
    return {
      transform: isCollapsed ? 'translateY(-50px)' : 'translateY(0)',
      height: '0px',
      flex: 1,
      transition: 'transform 0.3s ease'
    }
  })

  /**
   * 延迟隐藏移动端模态框（使用 VueUse 的 useTimeoutFn）
   */
  const { start: delayHideMobileModal } = useTimeoutFn(
    () => {
      showMobileModal.value = false
    },
    ANIMATION_DELAY,
    { immediate: false }
  )

  /**
   * 查找 iframe 对应的二级菜单列表
   */
  const findIframeMenuList = (currentPath: string, menuList: any[]) => {
    // 递归查找包含当前路径的菜单项
    const hasPath = (items: any[]): boolean => {
      for (const item of items) {
        if (item.path === currentPath) {
          return true
        }
        if (item.children && hasPath(item.children)) {
          return true
        }
      }
      return false
    }

    // 遍历一级菜单查找匹配的子菜单
    for (const menu of menuList) {
      if (menu.children && hasPath(menu.children)) {
        return menu.children
      }
    }
    return []
  }

  const { homePath } = useCommon()

  /**
   * 导航到首页
   */
  const navigateToHome = (): void => {
    router.push(homePath.value)
  }

  /**
   * 切换菜单显示/隐藏
   */
  const toggleMenuVisibility = (): void => {
    settingStore.setMenuOpen(!menuOpen.value)

    // 移动端模态框控制逻辑
    if (isMobileScreen.value) {
      if (!menuOpen.value) {
        // 菜单即将打开，立即显示模态框
        showMobileModal.value = true
      } else {
        // 菜单即将关闭，延迟隐藏模态框确保动画完成
        delayHideMobileModal()
      }
    }
  }

  /**
   * 处理菜单关闭（来自子组件）
   */
  const handleMenuClose = (): void => {
    if (isMobileScreen.value) {
      settingStore.setMenuOpen(false)
      delayHideMobileModal()
    }
  }

  /**
   * 切换双列菜单模式
   */
  const toggleDualMenuMode = (): void => {
    settingStore.setDualMenuShowText(!dualMenuShowText.value)
  }

  /**
   * 监听窗口尺寸变化，自动处理移动端菜单
   */
  watch(width, (newWidth) => {
    if (newWidth < MOBILE_BREAKPOINT) {
      settingStore.setMenuOpen(false)
      if (!menuOpen.value) {
        showMobileModal.value = false
      }
    } else {
      showMobileModal.value = false
    }
  })

  /**
   * 监听菜单开关状态和快捷按钮位置变化
   */
  watch(
    [menuOpen, fastButtonPosition, menuType],
    ([isMenuOpen, currentFastButtonPosition, currentMenuType]) => {
      // 只有垂直布局、菜单展开、且快捷按钮位置为bottom-left时，才添加更多菜单
      if (
        isMenuOpen &&
        currentMenuType === MenuTypeEnum.LEFT &&
        currentFastButtonPosition === FastButtonPositionEnum.BOTTOM_LEFT
      ) {
        menuStore.addMoreMenu()
      } else {
        // 其他情况都移除更多菜单
        menuStore.removeMoreMenu()
      }

      if (!isMobileScreen.value) {
        // 大屏幕设备上，模态框始终隐藏
        showMobileModal.value = false
      } else {
        // 小屏幕设备上，根据菜单状态控制模态框
        if (isMenuOpen) {
          // 菜单打开时立即显示模态框
          showMobileModal.value = true
        } else {
          // 菜单关闭时延迟隐藏模态框，确保动画完成
          delayHideMobileModal()
        }
      }
    },
    { immediate: true } // 立即执行一次，初始化状态
  )
</script>

<style lang="scss" scoped>
  @use './style';
</style>

<style lang="scss">
  @use './theme';

  .layout-sidebar {
    // 展开的宽度
    .el-menu:not(.el-menu--collapse) {
      width: v-bind(menuopenwidth);
    }

    // 折叠后宽度
    .el-menu--collapse {
      width: v-bind(menuclosewidth);
    }
  }
</style>
