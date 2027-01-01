import { useTranslation } from 'react-i18next'
import { Gamepad } from '../../shared/components/Gamepad'

export default function FirstGame() {
  const { t } = useTranslation()
  return (
    <>
      <Gamepad />
      <p className="text-xl font-bold sm:text-2xl">{t('firstGame.message')}</p>
    </>
  )
}
