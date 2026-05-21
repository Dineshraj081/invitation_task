const defaultGroups = [
  {
    name: "Irulappapuram Brother",
    people: [
      { name: "Siva mugesh", tag: "C" }
    ]
  },
  {
    name: "Punnainager Friends",
    people: [
      { name: "Yash", tag: "C" },
      { name: "Abinesh", tag: "S" },
      { name: "Bala", tag: "C" },
      { name: "Jerry", tag: "C" },
      { name: "Alstin", tag: "C" },
      { name: "Austin", tag: "P" },
      { name: "Alan frank", tag: "P" },
      { name: "Mourish", tag: "P" },
      { name: "Nithin", tag: "P" },
      { name: "Prashan", tag: "P" },
      { name: "Dhinu akka", tag: "C" }
    ]
  },
  {
    name: "Known Brothers",
    people: [
      { name: "Bigin", tag: "C" },
      { name: "Vinoth", tag: "C" }
    ]
  },
  {
    name: "Vision Group Friends",
    people: [
      { name: "Surjith", tag: "P" },
      { name: "Sunil", tag: "P" },
      { name: "Anto", tag: "C" },
      { name: "Flora", tag: "P" },
      { name: "Varshini", tag: "P" },
      { name: "Panisha", tag: "P" },
      { name: "Irfana", tag: "P" },
      { name: "Giltas", tag: "P" },
      { name: "Sowparnika", tag: "P" },
      { name: "Roshan", tag: "P" },
      { name: "Karthikeyan", tag: "P" },
      { name: "Muthu lakshmi", tag: "P" },
      { name: "Pramoth", tag: "P" },
      { name: "Rashmi", tag: "P" },
      { name: "Sofia", tag: "P" },
      { name: "Vimil bro", tag: "P" },
      { name: "Rajeshwari", tag: "P" }
    ]
  },
  {
    name: "School Friends",
    people: [
      { name: "Gokul", tag: "P" },
      { name: "Thanabal", tag: "P" },
      { name: "Thanga vimal", tag: "P" },
      { name: "Ajin", tag: "P" },
      { name: "Pravin", tag: "P" },
      { name: "Praveen", tag: "P" },
      { name: "Shalini", tag: "P" },
      { name: "Ajith vkv", tag: "P" },
      { name: "Anish", tag: "P" }
    ]
  },
  {
    name: "College Friends",
    people: [
      { name: "Prabu", tag: "C" },
      { name: "Vinil", tag: "C" },
      { name: "Caleb", tag: "P" },
      { name: "Selin", tag: "C" },
      { name: "Shalomi", tag: "P" },
      { name: "Sajila", tag: "P" },
      { name: "Sunniya", tag: "P" },
      { name: "Gowsick", tag: "P" },
      { name: "Blessing", tag: "P" },
      { name: "Akshy", tag: "P" },
      { name: "Hiran", tag: "P" },
      { name: "Jotham", tag: "P" },
      { name: "Karthick ECE", tag: "P" },
      { name: "Kumaresan", tag: "P" }
    ]
  },
  {
    name: "Mindtek Office",
    people: [
      { name: "Ijas", tag: "P" },
      { name: "Priya", tag: "P" },
      { name: "Karthik", tag: "P" },
      { name: "Sura", tag: "P" },
      { name: "Jenshika", tag: "P" },
      { name: "Ashika", tag: "P" }
    ]
  },
  {
    name: "Python Course Friends",
    people: [
      { name: "Ashanth", tag: "P" },
      { name: "Pratheesh", tag: "P" },
      { name: "Malar", tag: "P" },
      { name: "Pavithra", tag: "P" },
      { name: "Bruno", tag: "P" }
    ]
  },
  {
    name: "College Mam/Sir",
    people: [
      { name: "Jennifer", tag: "C" },
      { name: "Jesintha", tag: "C" },
      { name: "Manju mam", tag: "C" },
      { name: "Priyanka", tag: "C" },
      { name: "Jeya kumar", tag: "C" },
      { name: "Rani mam", tag: "C" }
    ]
  },
  {
    name: "Library",
    people: [
      { name: "Jegath", tag: "P" },
      { name: "Bosh", tag: "P" }
    ]
  }
];

const inviteStateStorageKey = "invitation-tracker-state";
const groupsStorageKey = "invitation-tracker-groups";

const groupsContainer = document.getElementById("groupsContainer");
const pendingContainer = document.getElementById("pendingContainer");
const searchInput = document.getElementById("searchInput");
const totalCount = document.getElementById("totalCount");
const invitedCount = document.getElementById("invitedCount");
const pendingCount = document.getElementById("pendingCount");
const pendingSummary = document.getElementById("pendingSummary");
const personCardTemplate = document.getElementById("personCardTemplate");
const personForm = document.getElementById("personForm");
const personNameInput = document.getElementById("personNameInput");
const groupSelect = document.getElementById("groupSelect");
const newGroupField = document.getElementById("newGroupField");
const newGroupInput = document.getElementById("newGroupInput");
const personTagInput = document.getElementById("personTagInput");
const formMessage = document.getElementById("formMessage");
const resetInvitesButton = document.getElementById("resetInvitesButton");

let filterText = "";
let groups = loadGroups();
const inviteState = loadInviteState();

function cloneDefaultGroups() {
  return JSON.parse(JSON.stringify(defaultGroups));
}

function normalizeTag(tag) {
  const normalizedTag = String(tag || "P").trim().toUpperCase();

  if (normalizedTag === "PHONE") {
    return "P";
  }

  if (normalizedTag === "CALL" || normalizedTag === "CARD") {
    return "C";
  }

  return normalizedTag;
}

function getTagLabel(tag) {
  const normalizedTag = normalizeTag(tag);

  if (normalizedTag === "P") {
    return "📱 Phone";
  }

  if (normalizedTag === "C") {
    return "💌 Card";
  }

  return normalizedTag;
}

function getTagSearchText(tag) {
  const normalizedTag = normalizeTag(tag);

  if (normalizedTag === "P") {
    return "p phone";
  }

  if (normalizedTag === "C") {
    return "c card";
  }

  return normalizedTag.toLowerCase();
}

function sanitizeGroups(groupsToSanitize) {
  return groupsToSanitize
    .map((group) => ({
      name: String(group.name || "").trim(),
      people: Array.isArray(group.people)
        ? group.people
          .map((person) => ({
            name: String(person.name || "").trim(),
            tag: normalizeTag(person.tag)
          }))
          .filter((person) => person.name)
        : []
    }))
    .filter((group) => group.name && group.people.length);
}

function loadGroups() {
  try {
    const storedGroups = JSON.parse(localStorage.getItem(groupsStorageKey) || "null");

    if (!storedGroups) {
      return cloneDefaultGroups();
    }

    return sanitizeGroups(storedGroups);
  } catch {
    return cloneDefaultGroups();
  }
}

function saveGroups() {
  localStorage.setItem(groupsStorageKey, JSON.stringify(groups));
}

function loadInviteState() {
  try {
    return JSON.parse(localStorage.getItem(inviteStateStorageKey) || "{}");
  } catch {
    return {};
  }
}

function saveInviteState() {
  localStorage.setItem(inviteStateStorageKey, JSON.stringify(inviteState));
}

function getPersonKey(groupName, personName) {
  return `${groupName}::${personName}`;
}

function isInvited(groupName, personName) {
  return Boolean(inviteState[getPersonKey(groupName, personName)]);
}

function setInvited(groupName, personName, value) {
  const personKey = getPersonKey(groupName, personName);

  if (value) {
    inviteState[personKey] = true;
  } else {
    delete inviteState[personKey];
  }

  saveInviteState();
}

function applyInvitedStateToPersonCard(personCard, invited) {
  const statusText = personCard.querySelector(".status-text");
  const toggleButton = personCard.querySelector(".toggle-button");

  statusText.textContent = invited ? "Invited" : "Pending invitation";
  toggleButton.innerHTML = invited ? "&#10003; Invited" : "Mark invited";
  personCard.classList.toggle("is-invited", invited);
}

function clearInviteStateForMissingPeople() {
  const validKeys = new Set(
    groups.flatMap((group) => group.people.map((person) => getPersonKey(group.name, person.name)))
  );

  Object.keys(inviteState).forEach((key) => {
    if (!validKeys.has(key)) {
      delete inviteState[key];
    }
  });

  saveInviteState();
}

function addPerson(personName, groupName, personTag) {
  const normalizedPersonName = personName.trim();
  const normalizedGroupName = groupName.trim();
  const normalizedTag = normalizeTag(personTag);

  if (!normalizedPersonName || !normalizedGroupName) {
    return { ok: false, message: "Name and group are required." };
  }

  const targetGroup = groups.find((group) => group.name.toLowerCase() === normalizedGroupName.toLowerCase());
  const personExists = targetGroup?.people.some((person) => person.name.toLowerCase() === normalizedPersonName.toLowerCase());

  if (personExists) {
    return { ok: false, message: "That person already exists in this group." };
  }

  if (targetGroup) {
    targetGroup.people.push({ name: normalizedPersonName, tag: normalizedTag });
  } else {
    groups.push({
      name: normalizedGroupName,
      people: [{ name: normalizedPersonName, tag: normalizedTag }]
    });
  }

  groups = groups.sort((left, right) => left.name.localeCompare(right.name));
  groups.forEach((group) => {
    group.people.sort((left, right) => left.name.localeCompare(right.name));
  });

  saveGroups();
  syncGroupOptions();
  render();

  return { ok: true, message: `${normalizedPersonName} added to ${normalizedGroupName}.` };
}

function removePerson(groupName, personName) {
  groups = groups
    .map((group) => {
      if (group.name !== groupName) {
        return group;
      }

      return {
        ...group,
        people: group.people.filter((person) => person.name !== personName)
      };
    })
    .filter((group) => group.people.length > 0);

  delete inviteState[getPersonKey(groupName, personName)];
  saveGroups();
  saveInviteState();
  syncGroupOptions();
  render();
}

function resetInvites() {
  Object.keys(inviteState).forEach((key) => {
    delete inviteState[key];
  });

  saveInviteState();
  render();
}

function matchesFilter(group, person) {
  const query = filterText.trim().toLowerCase();

  if (!query) {
    return true;
  }

  return `${group.name} ${person.name} ${getTagSearchText(person.tag)}`.toLowerCase().includes(query);
}

function getFilteredGroups() {
  return groups
    .map((group) => ({
      ...group,
      people: group.people.filter((person) => matchesFilter(group, person))
    }))
    .filter((group) => group.people.length > 0);
}

function syncGroupOptions() {
  const selectedValue = groupSelect.value;

  groupSelect.replaceChildren();

  groups.forEach((group) => {
    const option = document.createElement("option");
    option.value = group.name;
    option.textContent = group.name;
    groupSelect.append(option);
  });

  const customOption = document.createElement("option");
  customOption.value = "__new__";
  customOption.textContent = "Create new group";
  groupSelect.append(customOption);

  if ([...groupSelect.options].some((option) => option.value === selectedValue)) {
    groupSelect.value = selectedValue;
  } else {
    groupSelect.value = groups[0]?.name || "__new__";
  }

  toggleNewGroupField();
}

function toggleNewGroupField() {
  const showNewGroupField = groupSelect.value === "__new__";
  newGroupField.classList.toggle("hidden", !showNewGroupField);
  newGroupInput.required = showNewGroupField;

  if (!showNewGroupField) {
    newGroupInput.value = "";
  }
}

function renderGroups(filteredGroups) {
  groupsContainer.replaceChildren();

  filteredGroups.forEach((group, groupIndex) => {
    const groupCard = document.createElement("section");
    groupCard.className = "group-card";
    groupCard.style.animationDelay = `${groupIndex * 35}ms`;

    const groupHead = document.createElement("div");
    groupHead.className = "group-head";

    const title = document.createElement("h2");
    title.textContent = group.name;

    const count = document.createElement("span");
    count.textContent = `${group.people.length} people`;

    groupHead.append(title, count);

    const peopleList = document.createElement("div");
    peopleList.className = "people-list";

    group.people.forEach((person) => {
      const personCard = personCardTemplate.content.firstElementChild.cloneNode(true);
      const personName = personCard.querySelector(".person-name");
      const personTag = personCard.querySelector(".person-tag");
      const toggleButton = personCard.querySelector(".toggle-button");
      const removeButton = personCard.querySelector(".remove-button");
      const invited = isInvited(group.name, person.name);

      personName.textContent = person.name;
      personTag.textContent = getTagLabel(person.tag);
      removeButton.textContent = "Remove";

      applyInvitedStateToPersonCard(personCard, invited);

      toggleButton.addEventListener("click", () => {
        const nextInvited = !isInvited(group.name, person.name);

        setInvited(group.name, person.name, nextInvited);
        applyInvitedStateToPersonCard(personCard, nextInvited);
        updateSummary();
        renderPending(getFilteredGroups());
      });

      removeButton.addEventListener("click", () => {
        const shouldRemove = window.confirm(`Remove ${person.name} from ${group.name}?`);

        if (shouldRemove) {
          removePerson(group.name, person.name);
        }
      });

      peopleList.append(personCard);
    });

    groupCard.append(groupHead, peopleList);
    groupsContainer.append(groupCard);
  });

  if (!filteredGroups.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.textContent = "No matches found for this search.";
    groupsContainer.append(emptyState);
  }
}

function renderPending(filteredGroups) {
  pendingContainer.replaceChildren();

  const pendingGroups = filteredGroups
    .map((group) => ({
      name: group.name,
      people: group.people.filter((person) => !isInvited(group.name, person.name))
    }))
    .filter((group) => group.people.length > 0);

  pendingGroups.forEach((group) => {
    const pendingGroup = document.createElement("section");
    pendingGroup.className = "pending-group";

    const titleRow = document.createElement("div");
    titleRow.className = "pending-group-title";

    const title = document.createElement("h3");
    title.textContent = group.name;

    const count = document.createElement("span");
    count.textContent = `${group.people.length} pending`;

    titleRow.append(title, count);

    const list = document.createElement("ul");
    list.className = "pending-list";

    group.people.forEach((person) => {
      const item = document.createElement("li");
      const name = document.createElement("span");
      const tag = document.createElement("small");

      name.textContent = person.name;
      tag.textContent = getTagLabel(person.tag);

      item.append(name, tag);
      list.append(item);
    });

    pendingGroup.append(titleRow, list);
    pendingContainer.append(pendingGroup);
  });

  if (!pendingGroups.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.textContent = filterText ? "No pending people in this search." : "Everyone has been invited.";
    pendingContainer.append(emptyState);
  }
}

function updateSummary() {
  const allPeople = groups.flatMap((group) => group.people.map((person) => ({ groupName: group.name, ...person })));
  const invitedPeople = allPeople.filter((person) => isInvited(person.groupName, person.name));
  const pendingPeople = allPeople.length - invitedPeople.length;

  totalCount.textContent = String(allPeople.length);
  invitedCount.textContent = String(invitedPeople.length);
  pendingCount.textContent = String(pendingPeople);
  pendingSummary.textContent = `${pendingPeople} people pending overall`;
}

function render() {
  const filteredGroups = getFilteredGroups();
  updateSummary();
  renderGroups(filteredGroups);
  renderPending(filteredGroups);
}

personForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedGroup = groupSelect.value === "__new__" ? newGroupInput.value : groupSelect.value;
  const result = addPerson(personNameInput.value, selectedGroup, personTagInput.value);

  formMessage.textContent = result.message;

  if (result.ok) {
    personForm.reset();
    personTagInput.value = "P";
    syncGroupOptions();
    personNameInput.focus();
  }
});

groupSelect.addEventListener("change", toggleNewGroupField);

resetInvitesButton.addEventListener("click", () => {
  if (!Object.keys(inviteState).length) {
    formMessage.textContent = "There are no invited marks to reset.";
    return;
  }

  if (window.confirm("Clear all invited marks and keep the people list?")) {
    resetInvites();
    formMessage.textContent = "All invited marks were cleared.";
  }
});

searchInput.addEventListener("input", (event) => {
  filterText = event.target.value;
  render();
});

clearInviteStateForMissingPeople();
syncGroupOptions();
render();