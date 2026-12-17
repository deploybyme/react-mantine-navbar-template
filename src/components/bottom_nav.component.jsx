"use client";
import { usePathname, useRouter } from "next/navigation";
import { Box, Group, Text, UnstyledButton } from "@mantine/core";
import style from "@/style/navbar.module.css"

import { MOBILE_NAV, HOME_HREF } from "@/components/data/data";

export default function Bottom_Nav_Component() {
  const pathname = usePathname();
  const router = useRouter();

  const items = MOBILE_NAV;

  const isMatch = (item) =>
    pathname === item.href || pathname?.startsWith(item.href + "/");

  const matchedIndex = items.findIndex(
    (item) => item.href !== HOME_HREF && isMatch(item)
  );
  const homeIndex = items.findIndex((item) => item.href === HOME_HREF);

  // Any route that isn't one of the 4 tabs falls back to Home
  const activeIndex = matchedIndex >= 0 ? matchedIndex : homeIndex;
  const activeColor = items[activeIndex]?.color ?? "#161A21";

  return (
    <Group
      h={80}
      px="xl"
      className={style.bar}
      style={{
        "--i": Math.max(activeIndex, 0),
        "--n": items.length,
        "--indicator-color": activeColor,
      }}
      data-has-active={activeIndex >= 0}
      grow
    >
      {items.map((item, index) => {
        const active = index === activeIndex;
        const Icon = item.icon;
        return (
          <UnstyledButton
            key={item.href}
            onClick={()=>{
              if(navigator){
                navigator.vibrate(50);
              }
              router.push(item.href)
            }}
            className={`${style.unstyleButton} ${active ? style.active : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <Icon
              className={style.icon}
              size={28}
              stroke={1.6}
              color={active ? "white" : "#adb5bd"}
            />
            <Text className={style.text} size="xs">{item.label}</Text>
            {active && <Box className={style.indicator} />}
          </UnstyledButton>
        );
      })}
    </Group>
  );
}
