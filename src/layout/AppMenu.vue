<script setup>
import { ref } from "vue";

import AppMenuItem from "./AppMenuItem.vue";

const role = window.localStorage.getItem("role");

const model = ref([
  
 {
    // label: 'Home',
    items: [ ...(role === "Admin" || role === "Super Admin"
        ? [{ label: "Admin Dashboard", icon: "pi pi-fw pi-chart-bar", to: "/admin-dashboard" }]
        : []),],
  },
  {
    // label: 'Home',
    items: [{ label: "Dashboard", icon: "pi pi-fw pi-home", to: "/" }],
  },
  {
    items: [
      { label: "Tasks Board", icon: "pi pi-fw pi-briefcase", to: "/tasks" },
    ],
  },
  {
    items: [
      { label: "Resource", icon: "pi pi-fw pi-file-word", to: "/resources" },
    ],
  },
  // {
  //   // label: "Technologies",
  //   // icon: "pi pi-fw pi-microchip-ai",
  //   // to: "/technologies",
  //   items: [
  //     {
  //       label: "Technologies",
  //       icon: "pi pi-fw pi-microchip-ai",
  //       to: "/technologies",
  //     },
  //   ],
  // },
  // {
  //     label: 'UI Components',
  //     items: [
  //         { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', to: '/uikit/formlayout' },
  //         { label: 'Input', icon: 'pi pi-fw pi-check-square', to: '/uikit/input' },
  //         { label: 'Button', icon: 'pi pi-fw pi-mobile', to: '/uikit/button', class: 'rotated-icon' },
  //         { label: 'Table', icon: 'pi pi-fw pi-table', to: '/uikit/table' },
  //         { label: 'List', icon: 'pi pi-fw pi-list', to: '/uikit/list' },
  //         { label: 'Tree', icon: 'pi pi-fw pi-share-alt', to: '/uikit/tree' },
  //         { label: 'Panel', icon: 'pi pi-fw pi-tablet', to: '/uikit/panel' },
  //         { label: 'Overlay', icon: 'pi pi-fw pi-clone', to: '/uikit/overlay' },
  //         { label: 'Media', icon: 'pi pi-fw pi-image', to: '/uikit/media' },
  //         { label: 'Menu', icon: 'pi pi-fw pi-bars', to: '/uikit/menu' },
  //         { label: 'Message', icon: 'pi pi-fw pi-comment', to: '/uikit/message' },
  //         { label: 'File', icon: 'pi pi-fw pi-file', to: '/uikit/file' },
  //         { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', to: '/uikit/charts' },
  //         { label: 'Timeline', icon: 'pi pi-fw pi-calendar', to: '/uikit/timeline' },
  //         { label: 'Misc', icon: 'pi pi-fw pi-circle', to: '/uikit/misc' }
  //     ]
  // },
  // {
  //     items: [
  //         { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', to: '/uikit/formlayout' },
  //         { label: 'Input', icon: 'pi pi-fw pi-check-square', to: '/uikit/input' }
  //     ]
  // },
  ...(role === "Super Admin"
            ? [
            {
    // label: 'Settings',
    icon: "pi pi-fw pi-briefcase",
    to: "/pages",
    items: [
      {
        label: "Manage",
        icon: "pi pi-fw pi-database",
        items: [
          {
            label: "Users",
            icon: "pi pi-fw pi-users",
            to: "/users",
          },
          {
            label: "Teams",
            icon: "pi pi-fw pi-sitemap",
            to: "/teams",
          },
          // {
          //     label: 'Technologies',
          //     icon: 'pi pi-fw pi-microchip-ai',
          //     to: '/technologies'
          // }
        ],
      },
    ],
  },
              ]
            : []), 

  {
    // label: 'Settings',
    icon: "pi pi-fw pi-cog",
    items: [
      {
        label: "Settings",
        icon: "pi pi-fw pi-cog",
        items: [
          {
            label: "Profile",
            icon: "pi pi-fw pi-user-edit",
            to: "/profile",
          },
          ...(role === "Super Admin"
            ? [
                {
                  label: "Operations",
                  icon: "pi pi-fw pi-sitemap",
                  to: "/operations",
                },
              ]
            : []),
          // {
          //     label: 'Technologies',
          //     icon: 'pi pi-fw pi-microchip-ai',
          //     to: '/technologies'
          // }
        ],
      },
    ],
  },

]);
</script>

<template>
  <ul class="layout-menu">
    <template v-for="(item, i) in model" :key="item">
      <app-menu-item
        v-if="!item.separator"
        :item="item"
        :index="i"
      ></app-menu-item>
      <li v-if="item.separator" class="menu-separator"></li>
    </template>
  </ul>
</template>

<style lang="scss" scoped></style>
