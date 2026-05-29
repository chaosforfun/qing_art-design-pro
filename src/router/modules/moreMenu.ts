import { AppRouteRecord } from '@/types/router'

/**
 * 更多菜单的路由配置
 * 当菜单展开时添加到菜单列表中
 */
export const moreMenuRoutes: AppRouteRecord[] = [
  {
    name: 'MoreSettings',
    path: '/more-settings',
    component: '',
    meta: {
      title: '更多设置',
      icon: 'ri:more-fill',
      isIframe: false,
      keepAlive: false
    },
    children: [
      {
        name: 'ToolDownload',
        path: '/tool-download',
        component: '',
        meta: {
          title: '工具下载',
          icon: 'ri:download-2-line',
          link: 'https://www.baidu.com',
          isIframe: false,
          keepAlive: false
        }
      },
      {
        name: 'UserManual',
        path: '/user-manual',
        component: '',
        meta: {
          title: '用户手册',
          icon: 'ri:book-2-line',
          link: 'https://www.baidu.com',
          isIframe: false,
          keepAlive: false
        }
      },
      {
        name: 'InterfaceSetting',
        path: '/interface-setting',
        component: '',
        meta: {
          title: '界面设置',
          icon: 'ri:settings-3-line',
          action: 'openSetting',
          isIframe: false,
          keepAlive: false
        }
      },
      {
        name: 'UserCenter',
        path: '/system/user-center',
        component: '/system/user-center',
        meta: {
          title: '个人中心',
          icon: 'ri:user-line',
          isIframe: false,
          keepAlive: true
        }
      }
    ]
  }
]
