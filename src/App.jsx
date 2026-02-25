import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Asset,
  CTAButton,
  FixedBottomCTA,
  ListHeader,
  ProgressBar,
  Spacing,
  StepperRow,
  Top,
} from '@toss/tds-mobile'
import { adaptive } from '@toss/tds-colors'
import stretchMotions from './stretchMotions.json'

const STRETCH_SECONDS = 30

const getMotionDuration = (index) => {
  return stretchMotions[index]?.duration ?? STRETCH_SECONDS
}

const formatSeconds = (seconds) => {
  const safeSeconds = Math.max(0, seconds)
  return String(safeSeconds)
}

export const IntroPage = () => {
  const navigate = useNavigate()

  const handleMoveStart = () => {
    navigate('/start')
  }

  return (
    <div className="stretchScreen">
      <Spacing size={24} />

      <Top
        title={
          <Top.TitleParagraph size={22} color={adaptive.grey900}>
            스트레칭을 시작해볼까요?
          </Top.TitleParagraph>
        }
      />

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Asset.Image
          frameShape={{ width: 220 }}
          src="https://pub-abe08cee80574d77a405501d7c12503d.r2.dev/thumbnail.png"
          aria-hidden
        />
      </div>

      <Spacing size={20} />

      <ListHeader
        title={
          <ListHeader.TitleParagraph
            color={adaptive.grey800}
            fontWeight="bold"
            typography="t5"
          >
            이렇게 진행해요
          </ListHeader.TitleParagraph>
        }
        descriptionPosition="bottom"
      />
      <StepperRow
        left={<StepperRow.NumberIcon number={1} />}
        center={
          <StepperRow.Texts type="A" title="한 동작당 10초 이상 유지하기" />
        }
      />
      <StepperRow
        left={<StepperRow.NumberIcon number={2} />}
        center={<StepperRow.Texts type="A" title="호흡은 편안하게" />}
      />
      <StepperRow
        left={<StepperRow.NumberIcon number={3} />}
        center={<StepperRow.Texts type="A" title="적당한 자극 유지하기" />}
        hideLine
      />
      <FixedBottomCTA loading={false} onClick={handleMoveStart}>
        시작하기
      </FixedBottomCTA>
    </div>
  )
}

export const StartPage = () => {
  const navigate = useNavigate()
  const [currentMotionIndex, setCurrentMotionIndex] = useState(0)
  const [remainingSeconds, setRemainingSeconds] = useState(getMotionDuration(0))
  const [isDone, setIsDone] = useState(false)

  const currentMotion = stretchMotions[currentMotionIndex]
  const isFirstMotion = currentMotionIndex === 0
  const isLastMotion = currentMotionIndex === stretchMotions.length - 1

  useEffect(() => {
    if (isDone) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setRemainingSeconds((prevSeconds) => {
        if (prevSeconds > 1) {
          return prevSeconds - 1
        }

        let nextDuration = STRETCH_SECONDS
        setCurrentMotionIndex((prevIndex) => {
          if (prevIndex >= stretchMotions.length - 1) {
            setIsDone(true)
            nextDuration = getMotionDuration(prevIndex)
            return prevIndex
          }

          const nextIndex = prevIndex + 1
          nextDuration = getMotionDuration(nextIndex)
          return nextIndex
        })

        return nextDuration
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isDone])

  const handleMoveIntro = () => {
    navigate('/')
  }

  const handleMovePrevMotion = () => {
    if (isFirstMotion) {
      return
    }

    setCurrentMotionIndex((prevIndex) => {
      const nextIndex = prevIndex - 1
      setRemainingSeconds(getMotionDuration(nextIndex))
      return nextIndex
    })
  }

  const handleMoveNextMotion = () => {
    if (isLastMotion) {
      setIsDone(true)
      return
    }

    setCurrentMotionIndex((prevIndex) => {
      const nextIndex = prevIndex + 1
      setRemainingSeconds(getMotionDuration(nextIndex))
      return nextIndex
    })
  }

  if (isDone) {
    return (
      <div className="stretchScreen">
        <Spacing size={24} />
        <Top
          title={
            <Top.TitleParagraph size={22} color={adaptive.grey900}>
              10분 스트레칭 완료!
            </Top.TitleParagraph>
          }
          subtitleBottom={
            <Top.SubtitleParagraph color={adaptive.grey500}>
              오늘도 수고하셨어요
            </Top.SubtitleParagraph>
          }
        />
        <div className="clapIconWrapper">
          <Asset.Icon
            frameShape={Asset.frameShape.CleanW100}
            backgroundColor="transparent"
            name="icon-u1F44F"
            aria-hidden
            ratio="1/1"
          />
        </div>
        <FixedBottomCTA loading={false} onClick={handleMoveIntro}>
          처음으로
        </FixedBottomCTA>
      </div>
    )
  }

  return (
    <div className="stretchScreen">
      <div style={{ padding: '16px 16px 0' }}>
        <ProgressBar
          size="normal"
          color="#3182f6"
          progress={(currentMotionIndex + 1) / stretchMotions.length}
        />
      </div>
      <Spacing size={20} />
      <Top
        title={
          <Top.TitleParagraph size={22} color={adaptive.grey900}>
            {currentMotion.title}
          </Top.TitleParagraph>
        }
        subtitleBottom={
          <Top.SubtitleParagraph color={adaptive.grey500}>
            {currentMotion.description}
          </Top.SubtitleParagraph>
        }
      />

      <div className="motionLottieContainer">
        <Asset.Lottie
          frameShape={{ width: 375 }}
          src="https://static.toss.im/lotties/loading/load-ripple.json"
          loop
          speed={1}
          aria-hidden
        />
        <div className="motionTimerOverlay" aria-live="polite">
          {formatSeconds(remainingSeconds)}
        </div>
      </div>

      <FixedBottomCTA.Double
        leftButton={
          <CTAButton
            color="dark"
            variant="weak"
            display="block"
            disabled={isFirstMotion}
            onClick={handleMovePrevMotion}
          >
            이전
          </CTAButton>
        }
        rightButton={
          <CTAButton display="block" onClick={handleMoveNextMotion}>
            {isLastMotion ? '완료' : '다음'}
          </CTAButton>
        }
      />
    </div>
  )
}

export default IntroPage
