"use client";

import { api } from "@workspace/backend/_generated/api";
import { useQuery } from "convex/react";
import {
  GlobeIcon,
  PhoneCallIcon,
  PhoneIcon,
  WorkflowIcon,
} from "lucide-react";
import { useState } from "react";
import { IFeature, PluginCard } from "../components/plugin-card";
import { VapiConnectedView } from "../components/vapi-connected-view";
import { VapiPluginForm } from "../components/vapi-plugin-form";
import { VapiPluginRemoveDialog } from "../components/vapi-plugin-remove-dialog";

const vapiFeatures: IFeature[] = [
  {
    icon: GlobeIcon,
    label: "Web voice calls",
    description: "Voice chat directly in your app",
  },
  {
    icon: PhoneIcon,
    label: "Phone numbers",
    description: "Get dedicated business lines",
  },
  {
    icon: PhoneCallIcon,
    label: "Outbound calls",
    description: "Automated customer outreach",
  },
  {
    icon: WorkflowIcon,
    label: "Workflows",
    description: "Custom conversation flows",
  },
];

export const VapiView = () => {
  const vapiPlugin = useQuery(api.private.plugins.getOne, {
    service: "vapi",
  });

  const [connectOpen, setConnectOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);

  const toggleConnection = () => {
    if (vapiPlugin) {
      setRemoveOpen(true);
    } else {
      setConnectOpen(true);
    }
  };

  return (
    <>
      <VapiPluginRemoveDialog open={removeOpen} onOpenChange={setRemoveOpen} />
      <VapiPluginForm open={connectOpen} onOpenChange={setConnectOpen} />
      <div className="flex min-h-screen flex-col bg-muted p-8">
        <div className="mx-auto w-full max-w-screen-md">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-4xl">Vapi Plugin</h1>
            <p className="text-muted-foreground">
              Connect Vapi to enable AI voice calls and phone support
            </p>
          </div>
          <div className="mt-8">
            {vapiPlugin ? (
              <VapiConnectedView onDisconnect={toggleConnection} />
            ) : (
              <PluginCard
                features={vapiFeatures}
                serviceName="Vapi"
                serviceImage="/vapi.jpg"
                onSubmit={toggleConnection}
                isDisabled={vapiPlugin === undefined}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};
