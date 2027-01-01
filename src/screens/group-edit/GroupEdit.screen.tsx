import React, { useState } from 'react';

import { AppRoutes } from '@/constants';
import { GroupRules } from '@/game';
import { IdGenerator, useGameStore } from '@/stores';
import { Navigate, useParams } from 'react-router-dom';
import { Editor } from './composition/Editor';

/** `/groups/new` starts an empty group; an unknown id goes back to the list. */
export const GroupEditScreen: React.FC = () => {
  const { id } = useParams();
  const groups = useGameStore((state) => {
    return state.groups;
  });

  // `/groups/new` matches the `/groups/:id` route.
  const [initial] = useState(() => {
    if (AppRoutes.buildGroupEditPath({ groupId: id ?? '' }) === AppRoutes.GROUP_NEW) {
      return GroupRules.create({ id: IdGenerator.create(), groups, members: [] });
    }

    return groups.find((group) => {
      return group.id === id;
    });
  });

  if (!initial) {
    return <Navigate to={AppRoutes.GROUPS} replace />;
  }

  return <Editor initial={initial} />;
};
