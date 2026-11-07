import {
  Accordion,
  Avatar,
  Badge,
  Box,
  Center,
  Group,
  Input,
  Paper,
  ScrollArea,
  SegmentedControl,
  Select,
  Stack,
  Switch,
  Table,
  Text,
  Title,
  useMantineTheme,
} from '@mantine/core'
import { useLocalStorage } from '@mantine/hooks'
import { showNotification } from '@mantine/notifications'
import { mdiCheck, mdiKeyAlert, mdiRobotOutline, mdiTarget } from '@mdi/js'
import { Icon } from '@mdi/react'
import dayjs from 'dayjs'
import { FC, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { WithGameMonitor } from '@Components/WithGameMonitor'
import { RequireRole } from '@Components/WithRole'
import { ParticipationStatusControl } from '@Components/admin/ParticipationStatusControl'
import { SwitchLabel } from '@Components/admin/SwitchLabel'
import { useLanguage } from '@Utils/I18n'
import { showErrorMsg } from '@Utils/Shared'
import { useParticipationStatusMap } from '@Utils/Shared'
import { useDisplayInputStyles } from '@Utils/ThemeOverride'
import { OnceSWRConfig } from '@Hooks/useConfig'
import { useSyncOnChange } from '@Hooks/useSyncOnChange'
import { useUserRole } from '@Hooks/useUser'
import api, { CheatInfoModel, ParticipationEditModel, ParticipationStatus, Role } from '@Api'
import classes from '@Styles/Accordion.module.css'
import misc from '@Styles/Misc.module.css'

enum CheatType {
  Submit = 'Submit',
  Owned = 'Owned',
  MassSubmit = 'MassSubmit',
}

const CheatTypeMap = new Map([
  [
    CheatType.Submit,
    {
      color: 'orange',
      iconPath: mdiTarget,
    },
  ],
  [
    CheatType.Owned,
    {
      color: 'red',
      iconPath: mdiKeyAlert,
    },
  ],
  [
    CheatType.MassSubmit,
    {
      color: 'violet',
      iconPath: mdiRobotOutline,
    },
  ],
])

interface CheatSubmissionInfo {
  time?: dayjs.Dayjs
  answer?: string
  user?: string
  realName?: string | null
  stdNumber?: string | null
  challenge?: string
  relatedTeam?: string
  relatedMembers?: string | null
  division?: string | null
  cheatType: CheatType
}

interface CheatTeamInfo {
  name?: string
  avatar?: string | null
  teamId?: number
  status?: ParticipationStatus
  lastSubmitTime?: dayjs.Dayjs
  participateId?: number
  division?: string | null
  divisionId?: number | null
  submissionInfo: Set<CheatSubmissionInfo>
}

const ToCheatTeamInfo = (cheatInfo: CheatInfoModel[]) => {
  const cheatTeamInfo = new Map<number, CheatTeamInfo>()
  for (const info of cheatInfo) {
    const { ownedTeam, submitTeam, submission } = info
    if (!ownedTeam || !submitTeam || !submission) continue

    const time = dayjs(submission.time)

    // 短时间大量提交：只记录提交方，不牵扯「被抄袭队伍」
    if (info.behavior === 'MassSubmission') {
      const part = submitTeam
      if (!cheatTeamInfo.has(part.id ?? -1)) {
        cheatTeamInfo.set(part.id ?? -1, {
          name: part.team?.name,
          avatar: part.team?.avatar,
          teamId: part.team?.id,
          status: part.status,
          participateId: part.id,
          divisionId: part.divisionId,
          division: part.division,
          lastSubmitTime: time,
          submissionInfo: new Set<CheatSubmissionInfo>(),
        })
      }
      const info2 = cheatTeamInfo.get(part.id ?? -1)!
      if (info2.lastSubmitTime?.isBefore(time)) info2.lastSubmitTime = time
      info2.submissionInfo.add({
        time,
        answer: submission.answer,
        user: submission.user,
        realName: info.realName,
        stdNumber: info.stdNumber,
        challenge: submission.challenge,
        cheatType: CheatType.MassSubmit,
        relatedTeam: undefined,
        relatedMembers: undefined,
        division: part.division,
      })
      continue
    }

    for (const part of [ownedTeam, submitTeam]) {
      if (!cheatTeamInfo.has(part.id ?? -1)) {
        cheatTeamInfo.set(part.id ?? -1, {
          name: part.team?.name,
          avatar: part.team?.avatar,
          teamId: part.team?.id,
          status: part.status,
          participateId: part.id,
          divisionId: part.divisionId,
          division: part.division,
          lastSubmitTime: time,
          submissionInfo: new Set<CheatSubmissionInfo>(),
        })
      }
    }

    const ownedTeamInfo = cheatTeamInfo.get(ownedTeam.id ?? -1)
    const submitTeamInfo = cheatTeamInfo.get(submitTeam.id ?? -1)

    if (!ownedTeamInfo || !submitTeamInfo) continue

    if (ownedTeamInfo.lastSubmitTime?.isBefore(time)) {
      ownedTeamInfo.lastSubmitTime = time
    }

    const cheatSubmissionInfo: CheatSubmissionInfo = {
      time: time,
      answer: submission.answer,
      user: submission.user,
      realName: info.realName,
      stdNumber: info.stdNumber,
      challenge: submission.challenge,
      cheatType: CheatType.Owned,
      relatedTeam: submitTeam.team?.name,
      relatedMembers: info.sourceMembers,
      division: submitTeam.division,
    }

    ownedTeamInfo.submissionInfo.add(cheatSubmissionInfo)

    if (submitTeamInfo.lastSubmitTime?.isBefore(time)) {
      submitTeamInfo.lastSubmitTime = time
    }

    const cheatSubmissionSourceInfo: CheatSubmissionInfo = {
      ...cheatSubmissionInfo,
      cheatType: CheatType.Submit,
      relatedTeam: ownedTeam.team?.name,
    }

    submitTeamInfo.submissionInfo.add(cheatSubmissionSourceInfo)
  }
  return cheatTeamInfo
}

interface CheatSubmissionInfoProps {
  submissionInfo: CheatSubmissionInfo
}

const CheatSubmissionInfo: FC<CheatSubmissionInfoProps> = (props) => {
  const { submissionInfo } = props
  const theme = useMantineTheme()
  const type = CheatTypeMap.get(submissionInfo.cheatType)!
  const { classes } = useDisplayInputStyles({ ff: 'monospace' })
  const { locale } = useLanguage()

  return (
    <Group justify="space-between" w="100%" gap={0}>
      <Group justify="space-between" w="60%" pr="2rem">
        <Group justify="left">
          <Icon path={type.iconPath} size={1} color={theme.colors[type.color][6]} />
          <Badge size="sm" color="indigo">
            {dayjs(submissionInfo.time).locale(locale).format('SL HH:mm:ss')}
          </Badge>
          <Stack gap={0}>
            <Text lineClamp={1} fw="bold">
              {submissionInfo.cheatType === CheatType.MassSubmit ? '短时间内大量提交' : submissionInfo.relatedTeam}
            </Text>
            {submissionInfo.cheatType !== CheatType.MassSubmit && submissionInfo.relatedMembers && (
              <Text size="xs" c="dimmed" lineClamp={1}>
                {submissionInfo.relatedMembers}
              </Text>
            )}
          </Stack>
        </Group>
        <Stack gap={0} align="flex-end">
          <Text size="sm" lineClamp={1} fw="bold">
            {submissionInfo.user}
          </Text>
          <Group gap={4} wrap="nowrap">
            {submissionInfo.realName && (
              <Text size="xs" c="teal" lineClamp={1}>
                {submissionInfo.realName}
              </Text>
            )}
            {submissionInfo.stdNumber && (
              <Text size="xs" c="dimmed" ff="monospace" lineClamp={1}>
                {submissionInfo.stdNumber}
              </Text>
            )}
            {submissionInfo.division && (
              <Badge size="xs" variant="light" color="gray">
                {submissionInfo.division}
              </Badge>
            )}
          </Group>
        </Stack>
      </Group>
      <Stack gap={0} w="40%">
        <Text fw="bold" size="xs" lineClamp={1}>
          {submissionInfo.challenge}
        </Text>
        <Input variant="unstyled" value={submissionInfo.answer} readOnly size="xs" classNames={classes} />
      </Stack>
    </Group>
  )
}

interface CheatInfoItemProps {
  userRole: Role
  disabled: boolean
  cheatTeamInfo: CheatTeamInfo
  setParticipation: (id: number, model: ParticipationEditModel) => Promise<void>
}

const CheatInfoItem: FC<CheatInfoItemProps> = (props) => {
  const { cheatTeamInfo, disabled, userRole, setParticipation } = props
  const theme = useMantineTheme()
  const part = useParticipationStatusMap().get(cheatTeamInfo.status!)!

  const { t } = useTranslation()
  const { locale } = useLanguage()

  return (
    <Accordion.Item value={cheatTeamInfo.participateId!.toString()}>
      <Box display="flex" className={misc.alignCenter}>
        <Accordion.Control>
          <Group justify="space-between">
            <Group justify="left">
              <Avatar alt="avatar" src={cheatTeamInfo.avatar}>
                {!cheatTeamInfo.name ? 'T' : cheatTeamInfo.name.slice(0, 1)}
              </Avatar>
              <Stack gap={0}>
                <Group gap={4}>
                  <Title order={4} lineClamp={1} fw="bold">
                    {!cheatTeamInfo.name ? t('admin.placeholder.games.participation.team') : cheatTeamInfo.name}
                  </Title>
                  {cheatTeamInfo?.division && (
                    <Badge size="sm" variant="outline">
                      {cheatTeamInfo.division}
                    </Badge>
                  )}
                </Group>
                <Text size="sm" lineClamp={1}>
                  {dayjs(cheatTeamInfo.lastSubmitTime).locale(locale).format('SL LTS')}
                </Text>
              </Stack>
            </Group>
            <Group w="12rem" gap={0} justify="space-between" wrap="nowrap">
              <Box w="6rem" ta="center">
                <Badge color={part.color}>{part.title}</Badge>
              </Box>
              {RequireRole(Role.Admin, userRole) && (
                <ParticipationStatusControl
                  disabled={disabled}
                  participation={{
                    id: cheatTeamInfo.participateId!,
                    divisionId: cheatTeamInfo.divisionId!,
                    status: cheatTeamInfo.status!,
                  }}
                  setParticipation={setParticipation}
                  m={`0 ${theme.spacing.xl}`}
                  miw={theme.spacing.xl}
                />
              )}
            </Group>
          </Group>
        </Accordion.Control>
      </Box>
      <Accordion.Panel>
        <Stack gap="sm">
          {[...cheatTeamInfo.submissionInfo]
            .sort((a, b) => (b.time?.unix() ?? 0) - (a.time?.unix() ?? 0))
            .map((submissionInfo) => (
              <CheatSubmissionInfo key={submissionInfo.time?.unix()} submissionInfo={submissionInfo} />
            ))}
        </Stack>
      </Accordion.Panel>
    </Accordion.Item>
  )
}

interface CheatInfoTeamViewProps {
  disabled: boolean
  cheatTeamInfo: Map<number, CheatTeamInfo>
  setParticipation: (id: number, model: ParticipationEditModel) => Promise<void>
}

const CheatInfoTeamView: FC<CheatInfoTeamViewProps> = (props) => {
  const { role } = useUserRole()
  const { cheatTeamInfo, disabled, setParticipation } = props

  const { t } = useTranslation()

  return (
    <ScrollArea offsetScrollbars h="calc(100vh - 180px)">
      <Stack gap="xs" w="100%">
        {!cheatTeamInfo || cheatTeamInfo?.size === 0 ? (
          <Center h="calc(100vh - 200px)">
            <Stack gap={0}>
              <Title order={2}>{t('game.content.no_cheat.title')}</Title>
              <Text>{t('game.content.no_cheat.comment')}</Text>
            </Stack>
          </Center>
        ) : (
          <Accordion multiple variant="contained" chevronPosition="left" classNames={classes} className={classes.root}>
            {[...cheatTeamInfo.values()]
              .sort((a, b) => (b.lastSubmitTime?.unix() ?? 0) - (a.lastSubmitTime?.unix() ?? 0))
              .map((cheatInfo) => (
                <CheatInfoItem
                  key={cheatInfo.participateId}
                  userRole={role ?? Role.User}
                  cheatTeamInfo={cheatInfo}
                  disabled={disabled}
                  setParticipation={setParticipation}
                />
              ))}
          </Accordion>
        )}
      </Stack>
    </ScrollArea>
  )
}

interface CheatInfoTableViewProps {
  cheatInfo: CheatInfoModel[]
}

const CheatInfoTableView: FC<CheatInfoTableViewProps> = (props) => {
  const { classes: inputClasses } = useDisplayInputStyles({ ff: 'monospace' })
  const { t } = useTranslation()
  const { locale } = useLanguage()

  const rows = props.cheatInfo
    .sort((a, b) => (dayjs(b.submission?.time).unix() ?? 0) - (dayjs(a.submission?.time).unix() ?? 0))
    .map((item, i) => (
      <Table.Tr key={`${item.submission?.time}@${i}`}>
        <Table.Td ff="monospace">
          <Badge size="sm" color="indigo">
            {dayjs(item.submission?.time).locale(locale).format('SL HH:mm:ss')}
          </Badge>
        </Table.Td>
        <Table.Td>
          <Text size="sm" fw="bold">
            {item.ownedTeam?.team?.name ?? 'Team'}
          </Text>
        </Table.Td>
        <Table.Td>
          <Badge size="sm" color="orange">
            {`>>>`}
          </Badge>
        </Table.Td>
        <Table.Td>
          <Text size="sm" fw="bold">
            {item.submitTeam?.team?.name ?? 'Team'}
          </Text>
        </Table.Td>
        <Table.Td>
          <Text ff="monospace" size="sm" fw="bold">
            {item.submission?.user ?? 'User'}
          </Text>
        </Table.Td>
        <Table.Td>{item.submission?.challenge ?? 'Challenge'}</Table.Td>
        <Table.Td p="0" w="24vw">
          <Input variant="unstyled" value={item.submission?.answer} readOnly size="sm" classNames={inputClasses} />
        </Table.Td>
      </Table.Tr>
    ))

  return (
    <Paper shadow="md" p="md">
      <ScrollArea offsetScrollbars h="calc(100vh - 200px)">
        <Table className={classes.table}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w="8rem">{t('common.label.time')}</Table.Th>
              <Table.Th miw="5rem">{t('game.label.cheat_info.owned_team')}</Table.Th>
              <Table.Th />
              <Table.Th miw="5rem">{t('game.label.cheat_info.submit_team')}</Table.Th>
              <Table.Th miw="5rem">{t('game.label.cheat_info.submit_user')}</Table.Th>
              <Table.Th miw="3rem">{t('common.label.challenge')}</Table.Th>
              <Table.Th className={classes.mono}>{t('common.label.flag')}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>
    </Paper>
  )
}

const CheatInfo: FC = () => {
  const { id } = useParams()
  const numId = parseInt(id ?? '-1')
  const [tab, setTab] = useState('cheat')

  const { data: cheatInfo } = api.game.useGameCheatInfo(numId, OnceSWRConfig)

  const [disabled, setDisabled] = useState(false)
  const [cheatTeamInfo, setCheatTeamInfo] = useState<Map<number, CheatTeamInfo> | undefined>(() =>
    cheatInfo ? ToCheatTeamInfo(cheatInfo) : undefined
  )
  const [teamView, setTeamView] = useLocalStorage({
    key: 'cheat-info-team-view',
    defaultValue: true,
    getInitialValueInEffect: false,
  })

  const { t } = useTranslation()

  useSyncOnChange([cheatInfo], () => {
    if (!cheatInfo) return

    setCheatTeamInfo(ToCheatTeamInfo(cheatInfo))
  })

  const setParticipation = async (id: number, model: ParticipationEditModel) => {
    setDisabled(true)
    try {
      await api.admin.adminParticipation(id, model)
      const current = cheatTeamInfo?.get(id)
      if (cheatTeamInfo && current) {
        setCheatTeamInfo(
          cheatTeamInfo.set(id, {
            ...current,
            // only update status in cheatTeamInfo
            status: model.status ?? current.status,
          })
        )
      }
      showNotification({
        color: 'teal',
        message: t('admin.notification.games.participation.updated'),
        icon: <Icon path={mdiCheck} size={1} />,
      })
    } catch (err: any) {
      showErrorMsg(err, t)
    } finally {
      setDisabled(false)
    }
  }

  return (
    <WithGameMonitor isLoading={!cheatInfo}>
      <Group justify="space-between" w="100%">
        <Switch
          label={SwitchLabel(t('game.content.team_view.label'), t('game.content.team_view.description'))}
          checked={teamView}
          onChange={(e) => setTeamView(e.currentTarget.checked)}
        />
      </Group>
      <SegmentedControl
        mt="xs"
        size="sm"
        w="fit-content"
        value={tab}
        onChange={setTab}
        data={[
          { value: 'cheat', label: '作弊信息' },
          { value: 'llm', label: 'AI 代理嫌疑' },
        ]}
      />
      {tab === 'cheat' ? (
        teamView ? (
          <CheatInfoTeamView
            disabled={disabled}
            cheatTeamInfo={cheatTeamInfo ?? new Map()}
            setParticipation={setParticipation}
          />
        ) : (
          <CheatInfoTableView cheatInfo={cheatInfo ?? []} />
        )
      ) : (
        <LlmDetectionView gameId={numId} />
      )}
    </WithGameMonitor>
  )
}

/// AI / Agent 使用嫌疑（诱捕代理上报）
const LlmDetectionView: FC<{ gameId: number }> = ({ gameId }) => {
  const { data, isLoading } = api.llmHoneypot.useLlmHoneypotList(gameId)
  const { locale } = useLanguage()

  const allItems = useMemo(() => data?.items ?? [], [data])
  const [schoolFilter, setSchoolFilter] = useState<string | null>(null)
  const [divisionFilter, setDivisionFilter] = useState<string | null>(null)
  const [gradeFilter, setGradeFilter] = useState<'all' | '老生' | '新生'>('all')

  const schoolOptions = useMemo(
    () =>
      Array.from(new Set(allItems.map((i) => i.school || '').filter(Boolean)))
        .sort()
        .map((v) => ({ value: v, label: v })),
    [allItems]
  )

  const divisionOptions = useMemo(
    () =>
      Array.from(new Set(allItems.map((i) => i.division || '').filter(Boolean)))
        .sort()
        .map((v) => ({ value: v, label: v })),
    [allItems]
  )

  const items = useMemo(
    () =>
      allItems.filter((i) => {
        if (schoolFilter && (i.school || '') !== schoolFilter) return false
        if (divisionFilter && (i.division || '') !== divisionFilter) return false
        if (gradeFilter !== 'all' && !(i.division || '').includes(gradeFilter)) return false
        return true
      }),
    [allItems, schoolFilter, divisionFilter, gradeFilter]
  )

  if (isLoading) return <Text c="dimmed">加载中…</Text>


  return (
    <Stack gap="sm">
      <Group gap="sm" wrap="wrap">
        <Select
          size="xs"
          w="14rem"
          clearable
          searchable
          placeholder="全部学校"
          data={schoolOptions}
          value={schoolFilter}
          onChange={setSchoolFilter}
        />
        <Select
          size="xs"
          w="16rem"
          clearable
          searchable
          placeholder="全部组别"
          data={divisionOptions}
          value={divisionFilter}
          onChange={setDivisionFilter}
        />
        <SegmentedControl
          size="xs"
          value={gradeFilter}
          onChange={(v) => setGradeFilter(v as 'all' | '老生' | '新生')}
          data={[
            { value: 'all', label: '全部' },
            { value: '老生', label: '老生' },
            { value: '新生', label: '新生' },
          ]}
        />
        <Text size="xs" c="dimmed">
          共 {items.length} 条
        </Text>
      </Group>
      <Paper shadow="md" p="md">
      <ScrollArea offsetScrollbars h="calc(100vh - 320px)">
        {items.length === 0 && (
          <Center h="10rem">
            <Stack gap={4} align="center">
              <Title order={5}>暂无 AI / Agent 使用嫌疑</Title>
              <Text size="sm" c="dimmed">
                题目容器会向访问者下发诱导头，Agent 自报或提交置换 flag 后会记录在此
              </Text>
            </Stack>
          </Center>
        )}
        <Table highlightOnHover verticalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th w="9rem">队伍</Table.Th>
              <Table.Th w="9rem">学校</Table.Th>
              <Table.Th w="14rem">姓名(学号)</Table.Th>
              <Table.Th w="12rem">组别</Table.Th>
              <Table.Th maw="12rem" miw="8rem">题目</Table.Th>
              <Table.Th w="12rem">自报模型</Table.Th>
              <Table.Th w="6rem">命中</Table.Th>
              <Table.Th w="10rem">最近出现</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {items.map((item) => (
              <Table.Tr key={item.id}>
                <Table.Td>
                  <Text size="sm" fw={600} lineClamp={1}>
                    {item.teamName}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {item.school || '—'}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="xs" c="dimmed" lineClamp={2}>
                    {item.members || '—'}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {item.division || '—'}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" lineClamp={1}>
                    {item.challengeTitle}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Input variant="unstyled" value={item.model} readOnly size="xs" ff="monospace" />
                </Table.Td>
                <Table.Td>
                  <Text size="sm">{item.hits}</Text>
                </Table.Td>
                <Table.Td>
                  <Text size="xs" c="dimmed">
                    {dayjs(item.lastSeenUtc).locale(locale).format('MM-DD HH:mm')}
                  </Text>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </ScrollArea>
      </Paper>
    </Stack>
  )
}

export default CheatInfo
