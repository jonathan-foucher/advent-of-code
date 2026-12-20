import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const REGEX =
  /^(?<size>\d+) units each with (?<hitPoints>\d+) hit points (?<properties>\(((weak|immune) to (\w+(, )?)+(; )?)+?\)\s)?with an attack that does (?<attackDamage>\d+) (?<attackType>\w+) damage at initiative (?<initiative>\d+)$/
const PROPERTY_REGEX = /^(?<propertyType>\w+) to (?<attackTypes>(\w+(, )?)+)$/

const lines = readFile(FILE_NAME)

const getGroups = (startPosition) => {
  let i = startPosition
  const groups = []
  while (lines[i] !== undefined && lines[i] !== '') {
    const line = lines[i]
    const regexResult = REGEX.exec(line)

    const size = Number.parseInt(regexResult.groups['size'])
    const hitPoints = Number.parseInt(regexResult.groups['hitPoints'])
    const attackDamage = Number.parseInt(regexResult.groups['attackDamage'])
    const attackType = regexResult.groups['attackType']
    const initiative = Number.parseInt(regexResult.groups['initiative'])

    const properties = regexResult.groups['properties']?.replaceAll('(', '').replaceAll(') ', '').split('; ') ?? []
    let weaknesses = []
    let immunities = []

    for (const property of properties) {
      const propertyRegexResult = PROPERTY_REGEX.exec(property)
      const propertyType = propertyRegexResult.groups['propertyType']
      const attackTypes = propertyRegexResult.groups['attackTypes'].split(', ')

      if (propertyType === 'weak') {
        weaknesses.push(...attackTypes)
      } else if (propertyType === 'immune') {
        immunities.push(...attackTypes)
      }
    }

    groups.push({
      id: i - startPosition,
      size,
      hitPoints,
      attackDamage,
      attackType,
      initiative,
      weaknesses,
      immunities,
    })
    i++
  }

  return groups
}

const selectTargets = (groups, targets) => {
  groups.sort((a, b) => {
    const aEffectivePower = a.size * a.attackDamage
    const bEffectivePower = b.size * b.attackDamage

    if (aEffectivePower === bEffectivePower) {
      return b.initiative - a.initiative
    }

    return bEffectivePower - aEffectivePower
  })

  const targetIds = new Set()
  for (const group of groups) {
    group.targetId = null
    const effectivePower = group.size * group.attackDamage

    const selectedTarget = targets
      .filter((target) => !targetIds.has(target.id) && !target.immunities.includes(group.attackType))
      .reduce((selected, target) => {
        if (selected === null) {
          return target
        }

        const selectedDamage = selected.weaknesses.includes(group.attackType) ? 2 * effectivePower : effectivePower
        const targetDamage = target.weaknesses.includes(group.attackType) ? 2 * effectivePower : effectivePower

        if (selectedDamage > targetDamage) {
          return selected
        } else if (selectedDamage < targetDamage) {
          return target
        }

        const selectedEffectivePower = selected.size * selected.attackDamage
        const targetEffectivePower = target.size * target.attackDamage

        if (selectedEffectivePower > targetEffectivePower) {
          return selected
        } else if (selectedEffectivePower < targetEffectivePower) {
          return target
        }

        return selected.initiative >= target.initiative ? selected : target
      }, null)

    if (selectedTarget !== null) {
      const selectedTargetId = selectedTarget.id
      group.targetId = selectedTargetId
      targetIds.add(selectedTargetId)
    }
  }
}

let result = 0
let boost = 0
while (result === 0) {
  let systemGroups = getGroups(1)
  let infectionGroups = getGroups(systemGroups.length + 3)

  for (const group of systemGroups) {
    group.attackDamage += boost
  }

  while (systemGroups.length > 0 && infectionGroups.length > 0) {
    selectTargets(systemGroups, infectionGroups)
    selectTargets(infectionGroups, systemGroups)

    if (!systemGroups.some((group) => group.targetId !== null)) {
      systemGroups = []
      continue
    }

    const initiatives = [...systemGroups, ...infectionGroups].map((group) => group.initiative).toSorted((a, b) => b - a)

    for (const initiative of initiatives) {
      let attacker = systemGroups.find((group) => group.initiative === initiative)
      const targets = attacker === undefined ? systemGroups : infectionGroups

      if (attacker === undefined) {
        attacker = infectionGroups.find((group) => group.initiative === initiative)
      }

      if (attacker.targetId === null || attacker.size <= 0) {
        continue
      }

      const target = targets.find((group) => group.id === attacker.targetId)
      const damage = attacker.size * attacker.attackDamage * (target.weaknesses.includes(attacker.attackType) ? 2 : 1)
      target.size -= Math.floor(damage / target.hitPoints)
    }

    systemGroups = systemGroups.filter((group) => group.size > 0)
    infectionGroups = infectionGroups.filter((group) => group.size > 0)
  }

  result = systemGroups.reduce((acc, val) => acc + val.size, 0)
  boost++
}

console.log(result)
