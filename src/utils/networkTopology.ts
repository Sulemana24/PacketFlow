import { DeviceType, NetworkNodeData } from "@/types/network";

interface NetworkNode extends NetworkNodeData {
  id: string;
  x: number;
  y: number;
  throughput: number;
  packetLoss: number;
}

export function createDefaultTopology(): NetworkNode[] {
  return [
    {
      id: "router-1",
      label: "Router 1",
      type: "router" as DeviceType,
      x: 400,
      y: 200,
      status: "online",
      throughput: 1000,
      packetLoss: 0.01,
    },
    {
      id: "switch-1",
      label: "Switch 1",
      type: "switch" as DeviceType,
      x: 200,
      y: 350,
      status: "online",
      throughput: 100,
      packetLoss: 0.005,
    },
    {
      id: "host-1",
      label: "PC 1",
      type: "pc" as DeviceType,
      x: 100,
      y: 500,
      status: "online",
      throughput: 1000,
      packetLoss: 0,
    },
    {
      id: "host-2",
      label: "PC 2",
      type: "pc" as DeviceType,
      x: 300,
      y: 500,
      status: "online",
      throughput: 1000,
      packetLoss: 0,
    },
    {
      id: "server-1",
      label: "Server",
      type: "server" as DeviceType,
      x: 600,
      y: 350,
      status: "online",
      throughput: 10000,
      packetLoss: 0.001,
    },
  ];
}
