import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
  withRepeat,
  Easing,
  interpolate,
  runOnJS,
} from "react-native-reanimated";

const PARTICLE_COUNT = 24;

interface Particle {
  angle: number;
  radius: number;
  size: number;
  speed: number;
  opacity: number;
}

const useParticles = (): Particle[] => {
  return React.useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      angle: (i / PARTICLE_COUNT) * Math.PI * 2,
      radius: 60 + Math.random() * 50,
      size: 3 + Math.random() * 5,
      speed: 0.6 + Math.random() * 0.8,
      opacity: 0.3 + Math.random() * 0.7,
    }));
  }, []);
};

const OrbitalDot = ({
  particle,
  masterProgress,
  phase,
}: {
  particle: Particle;
  masterProgress: Animated.SharedValue<number>;
  phase: Animated.SharedValue<number>;
}) => {
  const style = useAnimatedStyle(() => {
    const p = masterProgress.value;
    const angle = particle.angle + phase.value * particle.speed;
    const r = particle.radius * interpolate(p, [0, 0.4, 1], [0, 1.1, 1]);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const opacity =
      particle.opacity * interpolate(p, [0, 0.2, 0.7, 1], [0, 1, 1, 0.4]);
    const scale = interpolate(p, [0, 0.3, 1], [0, 1.2, 1]);

    return {
      opacity,
      transform: [{ translateX: x }, { translateY: y }, { scale }],
    };
  });

  return (
    <Animated.View
      style={style}
      className="absolute bg-stone-400"
      style={{ width: particle.size, height: particle.size, borderRadius: particle.size / 2 }}
    />
  );
};

const ExpandRing = ({
  delay,
  size,
  masterProgress,
}: {
  delay: number;
  size: number;
  masterProgress: Animated.SharedValue<number>;
}) => {
  const prog = useSharedValue(0);

  useEffect(() => {
    prog.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 2200, easing: Easing.out(Easing.cubic) }),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const visible = masterProgress.value > 0.3 ? 1 : 0;
    return {
      opacity:
        visible * interpolate(prog.value, [0, 0.2, 0.8, 1], [0, 0.4, 0.15, 0]),
      transform: [
        { scale: interpolate(prog.value, [0, 1], [0.5, 2.2]) },
      ],
    };
  });

  return (
    <Animated.View
      style={style}
      className="absolute border-[1.5px] border-stone-400"
      style={{ width: size, height: size, borderRadius: size / 2 }}
    />
  );
};

const ArcRing = ({
  ringIndex,
  masterProgress,
  phase,
}: {
  ringIndex: number;
  masterProgress: Animated.SharedValue<number>;
  phase: Animated.SharedValue<number>;
}) => {
  const sizes = [130, 170, 210];
  const clockwise = ringIndex % 2 === 0;
  const speed = [1, 0.65, 0.4][ringIndex];

  const style = useAnimatedStyle(() => {
    const p = masterProgress.value;
    const rotation = phase.value * (clockwise ? 1 : -1) * speed * (180 / Math.PI);
    const scale = interpolate(p, [0, 0.5, 1], [0.3, 1.05, 1]);
    const opacity = interpolate(p, [0, 0.3, 1], [0, 0.18, 0.12 - ringIndex * 0.02]);

    return {
      opacity,
      transform: [{ rotate: `${rotation}deg` }, { scale }],
    };
  });

  const sz = sizes[ringIndex];

  return (
    <Animated.View
      style={style}
      className="absolute border border-stone-400 border-dashed"
      style={{ width: sz, height: sz, borderRadius: sz / 2 }}
    />
  );
};

const CheckSVG = () => (
  <View className="w-[52px] h-[52px] items-center justify-center">
    <View className="absolute w-1 h-[22px] bg-stone-400 rounded-full bottom-3 left-[14px] rotate-45" />
    <View className="absolute w-1 h-[36px] bg-stone-400 rounded-full bottom-2 right-[10px] -rotate-45" />
  </View>
);

const SuccessCircle = ({
  masterProgress,
  onComplete,
}: {
  masterProgress: Animated.SharedValue<number>;
  onComplete: () => void;
}) => {
  const circleScale = useSharedValue(0);
  const checkScale = useSharedValue(0);
  const checkRotate = useSharedValue(-45);
  const glowScale = useSharedValue(0.8);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    circleScale.value = withSpring(1, { damping: 9, stiffness: 130, mass: 0.8 });
    checkScale.value = withDelay(380, withSpring(1, { damping: 5, stiffness: 220, mass: 0.6 }));
    checkRotate.value = withDelay(380, withSpring(0, { damping: 7, stiffness: 200 }));

    glowOpacity.value = withDelay(500, withSequence(withTiming(1, { duration: 150 }), withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) })));
    glowScale.value = withDelay(500, withTiming(2, { duration: 800, easing: Easing.out(Easing.cubic) }));

    setTimeout(() => {
      masterProgress.value = withTiming(1, { duration: 1800, easing: Easing.out(Easing.cubic) });
      runOnJS(onComplete)();
    }, 300);
  }, []);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: circleScale.value }] }));
  const checkStyle = useAnimatedStyle(() => ({ transform: [{ scale: checkScale.value }, { rotate: `${checkRotate.value}deg` }] }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glowOpacity.value, transform: [{ scale: glowScale.value }] }));

  return (
    <>
      <Animated.View pointerEvents="none" style={glowStyle} className="absolute w-[110px] h-[110px] rounded-full bg-stone-400" />
      <Animated.View style={circleStyle} className="w-[110px] h-[110px] rounded-full bg-[#2D2D2D] items-center justify-center shadow-xl">
        <View className="absolute w-[90px] h-[90px] rounded-full border border-stone-400 opacity-25" />
        <Animated.View style={checkStyle}>
          <CheckSVG />
        </Animated.View>
      </Animated.View>
    </>
  );
};

interface SuccessAnimationProps {
  onComplete: () => void;
}

const SuccessAnimation: React.FC<SuccessAnimationProps> = ({ onComplete }) => {
  const masterProgress = useSharedValue(0);
  const phase = useSharedValue(0);
  const particles = useParticles();

  useEffect(() => {
    phase.value = withRepeat(withTiming(Math.PI * 2, { duration: 8000, easing: Easing.linear }), -1, false);
  }, []);

  return (
    <View className="items-center justify-center">
      <ExpandRing delay={0} size={140} masterProgress={masterProgress} />
      <ExpandRing delay={600} size={140} masterProgress={masterProgress} />
      <ExpandRing delay={1200} size={140} masterProgress={masterProgress} />
      {[0, 1, 2].map((i) => (
        <ArcRing key={i} ringIndex={i} masterProgress={masterProgress} phase={phase} />
      ))}
      {particles.map((p, i) => (
        <OrbitalDot key={i} particle={p} masterProgress={masterProgress} phase={phase} />
      ))}
      <SuccessCircle masterProgress={masterProgress} onComplete={onComplete} />
    </View>
  );
};

export default SuccessAnimation;
